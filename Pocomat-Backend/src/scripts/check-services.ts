// npm run check:services [your@email.com]
// Checks the real connections from your .env without starting the website:
//  1. MongoDB  - connects and counts admins
//  2. SMTP     - logs in to the mail server; with an email address it also sends a test email
//  3. Cloudinary - checks the account keys with Cloudinary's ping API
import "dotenv/config";
import { v2 as cloudinary } from "cloudinary";
import mongoose from "mongoose";
import { loadConfig } from "../config.js";
import { smtpTransport } from "../lib/email.js";
import { Admin } from "../models/people.js";

const config = loadConfig();
const testEmail = process.argv[2];
let failed = false;
const ok = (name: string, detail: string) => console.log(`OK    ${name}: ${detail}`);
const bad = (name: string, detail: string) => {
  failed = true;
  console.log(`FAIL  ${name}: ${detail}`);
};

try {
  await mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 8000 });
  ok("MongoDB", `connected, ${await Admin.countDocuments()} admin account(s)`);
} catch (error) {
  bad("MongoDB", (error as Error).message);
} finally {
  await mongoose.disconnect();
}

const transport = smtpTransport(config);
if (!transport) bad("SMTP", "SMTP_HOST (or a Gmail EMAIL_USER) is not set");
else
  try {
    await transport.verify();
    ok("SMTP", `signed in to ${config.smtp.host}:${config.smtp.port} as ${config.smtp.user || "(no login)"}`);
    if (testEmail) {
      await transport.sendMail({
        from: config.smtp.from,
        to: testEmail,
        subject: "Pocomat SMTP test",
        text: "SMTP is working for the Pocomat backend.",
      });
      ok("SMTP", `test email sent to ${testEmail}`);
    }
  } catch (error) {
    bad("SMTP", (error as Error).message);
  }

const c = config.cloudinary;
if (!(c.cloudName && c.apiKey && c.apiSecret))
  bad("Cloudinary", "CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET must all be set");
else
  try {
    cloudinary.config({ cloud_name: c.cloudName, api_key: c.apiKey, api_secret: c.apiSecret, secure: true });
    const result = await cloudinary.api.ping();
    ok("Cloudinary", `account ${c.cloudName} answered: ${result.status}`);
  } catch (error) {
    const e = error as { message?: string; error?: { message?: string } };
    bad("Cloudinary", e.error?.message || e.message || String(error));
  }

process.exit(failed ? 1 : 0);
