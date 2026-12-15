// npm run admin:setup
// Adds an admin (or updates their name and sections). The first admin ever
// created becomes the super admin, who can manage other admins in the panel.
// You can also pass settings instead of answering questions:
//   ADMIN_SETUP_EMAIL, ADMIN_SETUP_NAME, ADMIN_SETUP_SECTION (academy,study,devineers or all)
import "dotenv/config";
import { createInterface } from "node:readline/promises";
import { loadConfig } from "../config.js";
import { connectDatabase, disconnectDatabase } from "../db.js";
import { hashPassword } from "../lib/auth.js";
import { Admin } from "../models/people.js";
import { CODE, SECTIONS, type Section } from "../sections.js";

export async function saveAdmin(
  email: string,
  name: string,
  sections: Section[],
  password?: string,
) {
  const clean = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) throw new Error("Enter a valid email address.");
  if (!sections.length || sections.some((s) => !SECTIONS.includes(s)))
    throw new Error("Choose academy, study, devineers or all.");
  if (password !== undefined && password.length > 0 && password.length < 6)
    throw new Error("Password must be at least 6 characters.");
  const codes = [...new Set(sections.map((s) => CODE[s]))];
  const existing = await Admin.findOne({ email: clean });
  if (existing) {
    existing.name = name || existing.name;
    existing.sections = existing.role === "super-admin" ? ["ca", "abroad", "wd"] : codes;
    if (password) existing.password = hashPassword(password);
    await existing.save();
    return existing;
  }
  const first = !(await Admin.exists({ role: "super-admin" }));
  return Admin.create({
    email: clean,
    name: name || clean.split("@")[0],
    ...(password ? { password: hashPassword(password) } : {}),
    role: first ? "super-admin" : "admin",
    sections: first ? ["ca", "abroad", "wd"] : codes,
  });
}

const isMain = process.argv[1]?.replace(/\\/g, "/").endsWith("scripts/setup-admin.ts");
if (isMain) {
  try {
    let email = process.env.ADMIN_SETUP_EMAIL,
      name = process.env.ADMIN_SETUP_NAME,
      section = process.env.ADMIN_SETUP_SECTION,
      password = process.env.ADMIN_SETUP_PASSWORD;
    if (!email || !section || !password) {
      const rl = createInterface({ input: process.stdin, output: process.stdout });
      if (!email) email = (await rl.question("Admin email: ")).trim();
      if (!name) name = (await rl.question("Admin name: ")).trim();
      if (!password) password = (await rl.question("Admin password (min 6 chars): ")).trim();
      if (!section) section = (await rl.question("Section (academy / study / devineers / all): ")).trim();
      rl.close();
    }
    const sections: Section[] =
      section === "all" ? [...SECTIONS] : (section!.split(",").map((s) => s.trim()) as Section[]);
    await connectDatabase(loadConfig().mongoUri);
    const admin = await saveAdmin(email!, name || "", sections, password || undefined);
    console.log(
      `Saved ${admin.email} (${admin.role}) for ${admin.sections.join(", ")}. You can now sign in with email and password.`,
    );
  } catch (error) {
    console.error((error as Error).message);
    process.exitCode = 1;
  } finally {
    await disconnectDatabase();
  }
}
