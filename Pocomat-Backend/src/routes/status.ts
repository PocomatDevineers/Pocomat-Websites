// POST /api/status : a visitor checks what happened to a form they sent.
// They give the reference (from the screen or the receipt email) and the email
// address they used. Both must match, so nobody can look up someone else's
// request by guessing references.
// It is a POST, not a GET, so the email address never appears in a URL or a log.
import { Router, json, type RequestHandler } from "express";
import { z } from "zod";
import { SECTION_NAME } from "../sections.js";
import { resources } from "./resources.js";

const lookup = z
  .object({
    reference: z.string().trim().regex(/^[a-f0-9]{24}$/i),
    email: z.string().trim().email().max(200),
  })
  .strict();

// What the visitor sees, from the saved status (enrollments) or read flag (other forms).
export function visitorStatus(doc: { status?: string; read?: boolean }, enrollment: boolean) {
  if (enrollment)
    return doc.status === "accepted" ? "accepted" : doc.status === "rejected" ? "rejected" : "pending";
  return doc.read ? "seen" : "received";
}

export function statusRouter(deps: { limiter: RequestHandler }) {
  const router = Router();
  router.post("/", deps.limiter, json({ limit: "4kb" }), async (req, res) => {
    res.set("Cache-Control", "no-store");
    const parsed = lookup.safeParse(req.body);
    if (!parsed.success)
      return void res
        .status(400)
        .json({ message: "Enter your reference number and the email address you used." });
    const { reference, email } = parsed.data;
    for (const def of resources.filter((r) => r.type === "request")) {
      const doc = await def.model.findById(reference).lean<Record<string, any>>();
      if (!doc) continue;
      // Same answer for "wrong email" and "no such reference": no hints for guessers.
      if (String(doc.email || "").trim().toLowerCase() !== email.toLowerCase()) break;
      return void res.json({
        reference,
        kind: def.label,
        section: def.section,
        sectionName: SECTION_NAME[def.section],
        status: visitorStatus(doc, !!def.studentModel),
        course: doc.course || doc.service || doc.destination || undefined,
        submittedAt: new Date(doc.createdAt).toISOString(),
      });
    }
    res.status(404).json({
      message:
        "We could not find a request with this reference and email address. Check both and try again.",
    });
  });
  return router;
}
