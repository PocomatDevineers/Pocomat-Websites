// Reads every setting from environment variables (the .env file) in one place.
// No secret has a default value: if a secret is missing, that feature is turned off.
import path from "node:path";
import { fileURLToPath } from "node:url";

export const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);

export interface Config {
  production: boolean;
  port: number;
  host: string;
  mongoUri: string;
  origins: string[];
  siteUrl: string;
  frontendDir: string;
  mediaDir: string;
  trustProxy: number;
  formLimit: number;
  loginLimit: number;
  enableSwagger: boolean;
  cookie: { secure: boolean; sameSite: "Strict" | "Lax" | "None" };
  cloudinary: {
    cloudName?: string;
    apiKey?: string;
    apiSecret?: string;
    uploadPrefix?: string;
  };
  smtp: {
    host?: string;
    port: number;
    user?: string;
    password?: string;
    from?: string;
    requireTLS: boolean;
  };
}

const list = (value?: string) =>
  (value || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

export function loadConfig(env = process.env): Config {
  const production = env.NODE_ENV === "production";
  const smtpUser = env.SMTP_USER || env.EMAIL_USER || undefined;
  const smtpPort = Number(env.SMTP_PORT || 587);
  const sameSite = (env.COOKIE_SAMESITE || "Strict") as Config["cookie"]["sameSite"];
  return {
    production,
    port: Number(env.PORT || 5000),
    host: env.HOST || (production ? "0.0.0.0" : "127.0.0.1"),
    mongoUri: env.MONGO_URI || "mongodb://127.0.0.1:27017/pocomat",
    origins: [
      ...new Set([
        // Local development servers: never trusted in production.
        ...(production
          ? []
          : [3000, 5173, 5174, 4173].flatMap((port) => [
              `http://localhost:${port}`,
              `http://127.0.0.1:${port}`,
            ])),
        "https://pocomat.com",
        "https://www.pocomat.com",
        "https://pocomat-frontend.vercel.app",
        ...list(env.CLIENT_URL),
        ...list(env.APP_ORIGINS),
      ]),
    ],
    siteUrl: env.SITE_URL || "https://pocomat.com",
    frontendDir: path.resolve(root, env.FRONTEND_DIR || "../frontend"),
    mediaDir: path.resolve(root, env.MEDIA_DIR || "data/uploads"),
    trustProxy: Number(env.TRUST_PROXY || 0),
    formLimit: Number(env.FORM_RATE_LIMIT || 20),
    loginLimit: Number(env.LOGIN_RATE_LIMIT || 12),
    enableSwagger: env.ENABLE_SWAGGER ? env.ENABLE_SWAGGER === "true" : !production,
    cookie: {
      secure: env.COOKIE_SECURE ? env.COOKIE_SECURE === "true" : production,
      sameSite: ["Strict", "Lax", "None"].includes(sameSite) ? sameSite : "Strict",
    },
    cloudinary: {
      cloudName: env.CLOUDINARY_CLOUD_NAME || undefined,
      apiKey: env.CLOUDINARY_API_KEY || undefined,
      apiSecret: env.CLOUDINARY_API_SECRET || undefined,
      uploadPrefix: env.CLOUDINARY_UPLOAD_PREFIX || undefined,
    },
    smtp: {
      // Old .env files used EMAIL_USER / EMAIL_PASS; those still work.
      host:
        env.SMTP_HOST ||
        (smtpUser?.toLowerCase().endsWith("@gmail.com")
          ? "smtp.gmail.com"
          : undefined),
      port: smtpPort,
      user: smtpUser,
      password: env.SMTP_PASSWORD || env.EMAIL_PASS || undefined,
      from: env.SMTP_FROM || smtpUser,
      requireTLS: env.SMTP_REQUIRE_TLS
        ? env.SMTP_REQUIRE_TLS === "true"
        : smtpPort !== 465,
    },
  };
}
