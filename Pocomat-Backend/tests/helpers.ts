// Test setup shared by every test file:
//  - a temporary MongoDB in memory (mongodb-memory-server)
//  - a fake SMTP server that keeps every email it receives
//  - a fake Cloudinary upload API that records every upload
// Then the real app runs on a random port and talks to all three.
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { MongoMemoryServer } from "mongodb-memory-server";
import { SMTPServer } from "smtp-server";
import mongoose from "mongoose";

export interface Mail {
  to: string[];
  raw: string;
  text: string;
}
export interface Upload {
  url: string;
  body: string;
}

// Starts a server on a free port and returns the port. The listen callback
// works for both http servers and the SMTP server.
const listen = (server: any) =>
  new Promise<number>((resolve, reject) => {
    server.once?.("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = (server.server || server).address() as AddressInfo;
      resolve(address.port);
    });
  });

export async function startHarness(
  overrides: { production?: boolean; smtp?: boolean; cloudinary?: boolean; frontendDir?: string } = {},
) {
  const mongo = await MongoMemoryServer.create();
  const mails: Mail[] = [];
  const smtpLogins: string[] = [];
  const smtp = new SMTPServer({
    secure: false,
    disabledCommands: ["STARTTLS"],
    allowInsecureAuth: true,
    onAuth(auth, _session, callback) {
      smtpLogins.push(`${auth.username}:${auth.password}`);
      if (auth.username === "mailer@pocomat.test" && auth.password === "smtp-secret")
        return callback(null, { user: auth.username });
      callback(new Error("Invalid login"));
    },
    onData(stream, session, callback) {
      let raw = "";
      stream.on("data", (c: Buffer) => (raw += c.toString("utf8")));
      stream.on("end", () => {
        mails.push({
          to: session.envelope.rcptTo.map((r) => r.address),
          raw,
          // undo quoted-printable line wrapping and "=3D" escapes so the text is searchable
          text: raw.replace(/=\r?\n/g, "").replace(/=3D/g, "="),
        });
        callback();
      });
    },
  });
  const smtpPort = await listen(smtp as any);

  const uploads: Upload[] = [];
  const cloud: Server = createServer((req, res) => {
    let body = "";
    req.setEncoding("latin1");
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      uploads.push({ url: req.url || "", body });
      const field = (name: string) =>
        new RegExp(`name="${name}"\\r\\n\\r\\n([^\\r]*)`).exec(body)?.[1] || "";
      const resource = /\/(image|raw)\/upload/.exec(req.url || "")?.[1] || "image";
      const publicId = `${field("folder")}/${field("public_id")}`;
      res.setHeader("content-type", "application/json");
      if (!field("signature") || !field("api_key")) {
        res.statusCode = 401;
        return res.end(JSON.stringify({ error: { message: "Missing signature" } }));
      }
      // Delete request (uploader.destroy): answer like Cloudinary does.
      if (/\/destroy$/.test(req.url || "")) return res.end(JSON.stringify({ result: "ok" }));
      res.end(
        JSON.stringify({
          public_id: publicId,
          secure_url: `https://res.cloudinary.com/demo/${resource}/upload/v1/${encodeURI(publicId)}`,
        }),
      );
    });
  });
  const cloudPort = await listen(cloud as any);
  // The Cloudinary SDK decides between http and https when it is first loaded,
  // so the fake server address must be in the environment before the app is imported.
  process.env.CLOUDINARY_URL = `cloudinary://key:secret@demo?upload_prefix=http://127.0.0.1:${cloudPort}`;

  const mediaDir = await mkdtemp(path.join(tmpdir(), "pocomat-media-"));
  const { loadConfig } = await import("../src/config.js");
  const { createApp } = await import("../src/app.js");
  const { prepareDatabase } = await import("../src/db.js");
  await mongoose.connect(mongo.getUri());
  await prepareDatabase();

  const config = loadConfig({
    NODE_ENV: overrides.production ? "production" : "test",
    MONGO_URI: mongo.getUri(),
    FORM_RATE_LIMIT: "1000",
    LOGIN_RATE_LIMIT: "1000",
    MEDIA_DIR: mediaDir,
    ...(overrides.frontendDir ? { FRONTEND_DIR: overrides.frontendDir } : {}),
    ...(overrides.smtp === false
      ? {}
      : {
          SMTP_HOST: "127.0.0.1",
          SMTP_PORT: String(smtpPort),
          SMTP_USER: "mailer@pocomat.test",
          SMTP_PASSWORD: "smtp-secret",
          SMTP_FROM: "Pocomat <no-reply@pocomat.test>",
          SMTP_REQUIRE_TLS: "false",
        }),
    ...(overrides.cloudinary === false
      ? {}
      : {
          CLOUDINARY_CLOUD_NAME: "demo",
          CLOUDINARY_API_KEY: "key",
          CLOUDINARY_API_SECRET: "secret",
          CLOUDINARY_UPLOAD_PREFIX: `http://127.0.0.1:${cloudPort}`,
        }),
  });
  let now = Date.now();
  const { app } = createApp({ config, clock: () => now });
  const server = app.listen(0, "127.0.0.1");
  await new Promise((r) => server.once("listening", r));
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

  return {
    base,
    mails,
    smtpLogins,
    uploads,
    mediaDir,
    mongoUri: mongo.getUri(),
    advance(ms: number) {
      now += ms;
    },
    async waitForMail(count: number) {
      for (let i = 0; i < 100 && mails.length < count; i++) await new Promise((r) => setTimeout(r, 30));
      return mails;
    },
    async reset() {
      await mongoose.connection.db!.dropDatabase();
      await prepareDatabase();
      mails.length = 0;
      uploads.length = 0;
    },
    async stop() {
      await new Promise((r) => server.close(r));
      await new Promise((r) => smtp.close(r as () => void));
      await new Promise((r) => cloud.close(r));
      await mongoose.disconnect();
      await mongo.stop();
      await rm(mediaDir, { recursive: true, force: true });
    },
  };
}
export type Harness = Awaited<ReturnType<typeof startHarness>>;

// Small fetch helpers. `origin` defaults to the website's dev address.
export function client(h: Harness) {
  return async function call(
    method: string,
    url: string,
    body?: unknown,
    headers: Record<string, string> = {},
  ) {
    const isBuffer = Buffer.isBuffer(body) || body instanceof FormData;
    const response = await fetch(h.base + url, {
      method,
      headers: {
        ...(body !== undefined && !isBuffer ? { "content-type": "application/json" } : {}),
        ...headers,
      },
      body: body === undefined ? undefined : isBuffer ? (body as any) : JSON.stringify(body),
    });
    const text = await response.text();
    let data: any = text;
    try {
      data = JSON.parse(text);
    } catch {
      // not JSON
    }
    return { status: response.status, data, headers: response.headers };
  };
}

// Creates an admin and signs in through the real OTP email, returns the
// cookie and CSRF token for later requests.
export async function signIn(
  h: Harness,
  email: string,
  section: "academy" | "study" | "devineers",
  options: { role?: "admin" | "super-admin"; sections?: string[]; create?: boolean } = {},
) {
  const { Admin } = await import("../src/models/people.js");
  const code = { academy: "ca", study: "abroad", devineers: "wd" }[section];
  if (options.create !== false && !(await Admin.exists({ email })))
    await Admin.create({
      name: email.split("@")[0],
      email,
      role: options.role || "admin",
      sections: options.sections || [code],
    });
  const call = client(h);
  const before = h.mails.length;
  const sent = await call("POST", "/api/admin/request-otp", { email, section });
  if (sent.status !== 200) throw new Error("OTP request failed: " + JSON.stringify(sent.data));
  let otp: string | undefined;
  for (let i = 0; i < 100 && !otp; i++) {
    otp = h.mails
      .slice(before)
      .filter((m) => m.to.includes(email))
      .map((m) => /sign-in code is (\d{6})/.exec(m.text)?.[1])
      .find(Boolean);
    if (!otp) await new Promise((r) => setTimeout(r, 30));
  }
  if (!otp) throw new Error("No OTP email arrived");
  h.advance(61000); // later sign-ins are not blocked by the 60 second resend limit
  const verified = await call("POST", "/api/admin/verify-otp", { email, section, code: otp });
  if (verified.status !== 200) throw new Error("OTP verify failed: " + JSON.stringify(verified.data));
  const cookie = verified.headers.get("set-cookie")!.split(";")[0];
  const csrf = verified.data.csrf as string;
  return {
    cookie,
    csrf,
    setCookie: verified.headers.get("set-cookie")!,
    call: (method: string, url: string, body?: unknown, headers: Record<string, string> = {}) =>
      call(method, url, body, { cookie, "x-csrf-token": csrf, ...headers }),
  };
}
