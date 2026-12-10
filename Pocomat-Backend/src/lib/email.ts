// Sends email over SMTP with Nodemailer (login codes and admin alerts).
// Without SMTP settings:
//  - in development, the email is printed in the server console instead;
//  - in production, sending fails with a clear 503 error.
import nodemailer from "nodemailer";
import type { Config } from "../config.js";

export interface Mail {
  to: string | string[];
  subject: string;
  text: string;
  html?: string;
}
export type SendMail = (mail: Mail) => Promise<"email" | "console">;

export function smtpTransport(config: Config) {
  const { smtp } = config;
  if (!smtp.host) return null;
  return nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.port === 465,
    requireTLS: smtp.requireTLS,
    auth: smtp.user ? { user: smtp.user, pass: smtp.password } : undefined,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
}

export function createMailer(config: Config): SendMail {
  const transport = smtpTransport(config);
  if (transport)
    return async (mail) => {
      await transport.sendMail({ from: config.smtp.from, ...mail });
      return "email";
    };
  return async (mail) => {
    if (config.production)
      throw Object.assign(
        new Error(
          "Email delivery is not configured. Set the SMTP settings on the server.",
        ),
        { status: 503 },
      );
    console.log(
      `[Pocomat email: SMTP not configured]\nTo: ${[mail.to].flat().join(", ")}\nSubject: ${mail.subject}\n${mail.text}\n`,
    );
    return "console";
  };
}

export const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );
