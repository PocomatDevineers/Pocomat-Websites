// Checks that a request comes from a signed-in admin of the right section,
// and that changes carry the CSRF token from the sign-in response.
import { timingSafeEqual } from "node:crypto";
import type { NextFunction, Request, RequestHandler, Response } from "express";
import type { Section } from "../sections.js";
import type { AdminSession, Auth } from "./auth.js";

const SAFE = ["GET", "HEAD", "OPTIONS"];
// Compares in constant time, so the response time does not leak the token.
const sameToken = (given: string | undefined, expected: string) =>
  !!given &&
  given.length === expected.length &&
  timingSafeEqual(Buffer.from(given), Buffer.from(expected));

export function createGate(auth: Auth) {
  async function current(req: Request, res: Response): Promise<AdminSession | null> {
    if (!("admin" in res.locals)) res.locals.admin = await auth.session(req.get("cookie"));
    return res.locals.admin;
  }
  // Sends the error response itself and returns null when access is refused.
  async function check(
    req: Request,
    res: Response,
    section?: Section,
    superAdmin = false,
  ): Promise<AdminSession | null> {
    const session = await current(req, res);
    if (!session) {
      res.status(401).json({ message: "Sign in to continue." });
      return null;
    }
    if (section && session.section !== section) {
      res.status(403).json({
        message: "Your session is for another section. Sign in to this section's admin.",
      });
      return null;
    }
    if (!SAFE.includes(req.method) && !sameToken(req.get("x-csrf-token"), session.csrf)) {
      res.status(403).json({ message: "Session verification failed. Refresh and try again." });
      return null;
    }
    if (superAdmin && session.role !== "super-admin") {
      res.status(403).json({ message: "Only a super admin can manage admin accounts." });
      return null;
    }
    return session;
  }
  const requireAdmin =
    (section?: Section, superAdmin = false): RequestHandler =>
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        if (await check(req, res, section, superAdmin)) next();
      } catch (error) {
        next(error);
      }
    };
  return { current, check, requireAdmin };
}
export type Gate = ReturnType<typeof createGate>;
