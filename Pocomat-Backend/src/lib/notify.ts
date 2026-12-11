// Emails the section's admins when a visitor submits a form, and writes the
// activity log.
import { Admin } from "../models/people.js";
import { Audit } from "../models/cms.js";
import { CODE, SECTION_NAME, type Section } from "../sections.js";
import { escapeHtml, type SendMail } from "./email.js";
import type { AdminSession } from "./auth.js";

const label = (key: string) =>
  key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

export function createNotifier(sendMail: SendMail) {
  return async function notify(
    section: Section,
    what: string,
    data: Record<string, unknown>,
  ) {
    const admins = await Admin.find({ sections: CODE[section] }).select("email").lean();
    if (!admins.length) return "no-admins" as const;
    const rows = Object.entries(data)
      .filter(([, v]) => v !== undefined && v !== "")
      .map(([k, v]) => [label(k), v === true ? "Yes" : v === false ? "No" : String(v)]);
    await sendMail({
      to: admins.map((a) => a.email as string),
      subject: `New ${what.toLowerCase()} - ${SECTION_NAME[section]}`,
      text:
        `A new ${what.toLowerCase()} was submitted on the ${SECTION_NAME[section]} website.\n\n` +
        rows.map(([k, v]) => `${k}: ${v}`).join("\n") +
        "\n\nOpen the admin panel to review it.",
      html:
        `<div style="font-family:Arial,sans-serif;max-width:560px"><h2 style="color:#16a34a">New ${escapeHtml(what.toLowerCase())}</h2><p>Submitted on the ${SECTION_NAME[section]} website.</p><table style="border-collapse:collapse">` +
        rows
          .map(
            ([k, v]) =>
              `<tr><th style="text-align:left;padding:4px 12px 4px 0;vertical-align:top">${escapeHtml(k)}</th><td style="padding:4px 0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
          )
          .join("") +
        `</table><p style="color:#666;font-size:12px">Open the admin panel to review it.</p></div>`,
    });
    return "sent" as const;
  };
}
export type Notify = ReturnType<typeof createNotifier>;

// Emails the visitor a receipt: "we received your enrollment, reference ...".
// Anyone can type any email address into a form, so this email holds no text
// the visitor typed (no name, no message). It cannot be used to send spam.
export function createReceipt(sendMail: SendMail, siteUrl: string) {
  return async function receipt(section: Section, what: string, to: string, reference: string) {
    const link = new URL("/application-status", siteUrl);
    link.searchParams.set("ref", reference);
    const name = SECTION_NAME[section];
    await sendMail({
      to,
      subject: `We received your ${what.toLowerCase()} - ${name}`,
      text:
        `Thank you for contacting Pocomat ${name}. We received your ${what.toLowerCase()}.\n\n` +
        `Reference: ${reference}\n\n` +
        `Check its status any time (you will need this email address):\n${link.href}\n\n` +
        "If you did not send this, you can ignore this email.",
      html:
        `<div style="font-family:Arial,sans-serif;max-width:560px"><h2 style="color:#16a34a">We received your ${escapeHtml(what.toLowerCase())}</h2>` +
        `<p>Thank you for contacting Pocomat ${name}.</p>` +
        `<p>Reference: <strong style="font-family:monospace">${escapeHtml(reference)}</strong></p>` +
        `<p><a href="${escapeHtml(link.href)}" style="display:inline-block;background:#16a34a;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:bold">Check status</a></p>` +
        `<p style="color:#666;font-size:12px">You will need this email address to check the status. If you did not send this, you can ignore this email.</p></div>`,
    });
  };
}
export type Receipt = ReturnType<typeof createReceipt>;

export function logAction(session: AdminSession, action: string) {
  return Audit.create({ email: session.email, section: session.section, action });
}
