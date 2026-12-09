import "dotenv/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createInterface } from "node:readline/promises";
import { createAccount, type Section } from "./auth.js";
const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);
try {
  let email = process.env.ADMIN_SETUP_EMAIL,
    section = process.env.ADMIN_SETUP_SECTION;
  if (!email || !section) {
    const rl = createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    if (!email) email = (await rl.question("Admin email: ")).trim();
    if (!section)
      section = (
        await rl.question("Section (academy / study / devineers / all): ")
      ).trim();
    rl.close();
  }
  const sections: Section[] =
    section === "all"
      ? ["academy", "study", "devineers"]
      : (section.split(",").map((s) => s.trim()) as Section[]);
  await createAccount(
    process.env.AUTH_FILE || path.join(root, "server/data/admin.json"),
    email,
    sections,
  );
  console.log(
    `Admin email registered for ${sections.join(", ")}. Start the project and use Send OTP on its login page.`,
  );
} catch (error) {
  console.error((error as Error).message);
  process.exitCode = 1;
}
