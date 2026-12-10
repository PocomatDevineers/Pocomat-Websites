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

export function logAction(session: AdminSession, action: string) {
  return Audit.create({ email: session.email, section: session.section, action });
}
