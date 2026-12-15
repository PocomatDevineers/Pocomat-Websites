// Admin sign-in with a one-time code (OTP) sent by email.
// 1. request(): the email must belong to an Admin with access to the section.
//    A 6-digit code is emailed. Only a hash of it is kept, for 5 minutes.
// 2. verify(): the right code creates a session. The browser gets an HttpOnly
//    cookie (JavaScript cannot read it) plus a CSRF token that must be sent in
//    the x-csrf-token header on every change.
// Sessions are kept in memory, so restarting the server signs everyone out.
import bcrypt from "bcryptjs";
import {
  createHash,
  randomBytes,
  randomInt,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import { Admin, AdminSessionDoc } from "../models/people.js";
import { CODE, SECTION_NAME, type Section } from "../sections.js";
import type { SendMail } from "./email.js";

export interface AdminSession {
  id: string;
  email: string;
  name: string;
  role: "super-admin" | "admin";
  section: Section;
  csrf: string;
}

const COOKIE = "pocomat_admin";
const digest = (s: string) => createHash("sha256").update(s).digest("hex");

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `scrypt$${salt}$${hash}`;
}

export function verifyPassword(password: string, stored: string | undefined): boolean {
  if (!stored) return false;
  if (stored.startsWith("scrypt$")) {
    const [, salt, hex] = stored.split("$");
    if (!salt || !hex) return false;
    const expected = Buffer.from(hex, "hex");
    const actual = scryptSync(password, salt, expected.length);
    return actual.length === expected.length && timingSafeEqual(actual, expected);
  }
  if (/^\$2[aby]\$/.test(stored)) {
    return bcrypt.compareSync(password, stored);
  }
  return false;
}
const readToken = (header: string | undefined) =>
  (header || "")
    .split(";")
    .map((s) => s.trim())
    .find((s) => s.startsWith(COOKIE + "="))
    ?.slice(COOKIE.length + 1);

export function createAuth(options: {
  sendMail: SendMail;
  secure: boolean;
  sameSite: "Strict" | "Lax" | "None";
  clock?: () => number;
}) {
  const clock = options.clock || Date.now;
  const pending = new Map<
    string,
    { hash: string; expires: number; attempts: number; sentAt: number }
  >();
  const key = (email: string, section: Section) =>
    section + ":" + email.toLowerCase();
  const account = (email: string, section: Section) =>
    Admin.findOne({ email: email.toLowerCase().trim(), sections: CODE[section] });
  function purge() {
    const now = clock();
    for (const [k, v] of pending) if (v.expires < now) pending.delete(k);
  }
  async function createSession(email: string, section: Section) {
    const token = randomBytes(32).toString("hex"),
      csrf = randomBytes(24).toString("hex");
    await AdminSessionDoc.create({
      tokenHash: digest(token),
      email,
      section,
      csrf,
      expiresAt: new Date(clock() + 8 * 60 * 60 * 1000),
    });
    return { token, csrf };
  }
  return {
    // Path=/api so the cookie also reaches /api/ca-courses and the other resource routes.
    cookie(token: string, maxAge: number) {
      const secure = options.secure || options.sameSite === "None";
      return `${COOKIE}=${token}; Path=/api; HttpOnly; SameSite=${options.sameSite}; Max-Age=${maxAge}${secure ? "; Secure" : ""}`;
    },
    async configured(section?: Section) {
      return !!(await Admin.exists(section ? { sections: CODE[section] } : {}));
    },
    async request(email: string, section: Section) {
      purge();
      const admin = await account(email, section);
      if (!admin) return null;
      const id = key(email, section),
        previous = pending.get(id);
      if (previous && clock() - previous.sentAt < 60000)
        throw Object.assign(
          new Error("Please wait 60 seconds before requesting another code."),
          { status: 429 },
        );
      const code = String(randomInt(100000, 1000000));
      let delivery: "email" | "console";
      try {
        delivery = await options.sendMail({
          to: admin.email,
          subject: "Pocomat admin sign-in code",
          text: `Your ${SECTION_NAME[section]} admin sign-in code is ${code}. It expires in 5 minutes. Do not share it.`,
          html: `<div style="font-family:Arial,sans-serif;max-width:480px;margin:0 auto"><h2 style="color:#16a34a">Pocomat Admin Login</h2><p>Your ${SECTION_NAME[section]} sign-in code. It expires in 5 minutes.</p><div style="font-size:32px;font-weight:bold;letter-spacing:8px;text-align:center;padding:16px;background:#f0fdf4;border-radius:8px;color:#16a34a">${code}</div><p style="color:#666;font-size:12px;margin-top:24px">If you did not request this, ignore this email.</p></div>`,
        });
      } catch (error) {
        const status = (error as { status?: number }).status;
        console.error("Sign-in email failed:", (error as Error).message);
        throw Object.assign(
          new Error(
            status === 503
              ? (error as Error).message
              : "The sign-in email could not be sent. Check the SMTP settings.",
          ),
          { status: status === 503 ? 503 : 502 },
        );
      }
      pending.set(id, {
        hash: digest(code),
        expires: clock() + 5 * 60 * 1000,
        attempts: 0,
        sentAt: clock(),
      });
      return { delivery };
    },
    async verify(email: string, section: Section, code: string) {
      purge();
      const id = key(email, section),
        challenge = pending.get(id);
      if (!challenge) return null;
      challenge.attempts++;
      if (challenge.attempts > 5) {
        pending.delete(id);
        return null;
      }
      if (!timingSafeEqual(Buffer.from(challenge.hash), Buffer.from(digest(code))))
        return null;
      pending.delete(id);
      const admin = await account(email, section);
      if (!admin) return null;
      const { token, csrf } = await createSession(admin.email, section);
      return { token, email: admin.email as string, section, csrf };
    },
    async login(email: string, password: string, section: Section) {
      purge();
      const admin = await Admin.findOne({
        email: email.toLowerCase().trim(),
        sections: CODE[section],
      }).select("+password");
      if (!admin || !verifyPassword(password, admin.password)) return null;
      const { token, csrf } = await createSession(admin.email, section);
      return {
        token,
        email: admin.email as string,
        name: admin.name as string,
        role: admin.role as "super-admin" | "admin",
        section,
        csrf,
      };
    },
    // Looks the admin up again on every request, so removing an admin or
    // taking away a section ends their session straight away.
    async session(header: string | undefined): Promise<AdminSession | null> {
      purge();
      const token = readToken(header);
      if (!token) return null;
      const tokenHash = digest(token);
      const stored = await AdminSessionDoc.findOne({ tokenHash }).lean<{
        email: string;
        section: Section;
        csrf: string;
        expiresAt: Date;
      }>();
      if (!stored) return null;
      if (new Date(stored.expiresAt).getTime() <= clock()) {
        await AdminSessionDoc.deleteOne({ tokenHash });
        return null;
      }
      const admin = await account(stored.email, stored.section);
      if (!admin) {
        await AdminSessionDoc.deleteOne({ tokenHash });
        return null;
      }
      return {
        id: String(admin._id),
        email: admin.email,
        name: admin.name,
        role: admin.role,
        section: stored.section,
        csrf: stored.csrf,
      };
    },
    async logout(header: string | undefined) {
      const token = readToken(header);
      if (token) await AdminSessionDoc.deleteOne({ tokenHash: digest(token) });
    },
  };
}
export type Auth = ReturnType<typeof createAuth>;
