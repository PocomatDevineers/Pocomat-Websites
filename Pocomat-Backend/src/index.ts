// Starts the server: read settings, connect to MongoDB, listen for requests.
import "dotenv/config";
import { createApp } from "./app.js";
import { loadConfig } from "./config.js";
import { connectDatabase, disconnectDatabase } from "./db.js";
import { purgeRejectedEnrollments } from "./routes/resources.js";

const config = loadConfig();
try {
  await connectDatabase(config.mongoUri);
  console.log("MongoDB connected");
} catch (error) {
  console.error("MongoDB connection failed:", (error as Error).message);
  process.exit(1);
}

const { app, config: used } = createApp({ config });
const server = app.listen(used.port, used.host, () => {
  console.log(`Pocomat API: http://${used.host}:${used.port}`);
  console.log(`Email: ${used.smtp.host ? "SMTP " + used.smtp.host : "not configured (emails are printed here)"}`);
  console.log(
    `Uploads: ${used.cloudinary.cloudName && used.cloudinary.apiKey && used.cloudinary.apiSecret ? "Cloudinary" : used.production ? "NOT configured" : "local folder " + used.mediaDir}`,
  );
});

// Every hour, delete enrollments that were rejected more than 24 hours ago.
const timer = setInterval(() => {
  purgeRejectedEnrollments()
    .then((n) => n && console.log(`Auto-deleted ${n} rejected enrollments older than 24h`))
    .catch((e: Error) => console.error("Auto-delete of rejected enrollments failed:", e.message));
}, 60 * 60 * 1000);

for (const signal of ["SIGTERM", "SIGINT"])
  process.on(signal, () => {
    clearInterval(timer);
    server.close(() => disconnectDatabase().finally(() => process.exit(0)));
  });
