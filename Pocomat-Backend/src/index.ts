// Starts the server: read settings, connect to MongoDB, listen for requests.
import "dotenv/config";
import { createApp } from "./app.js";
import { loadConfig } from "./config.js";
import { connectDatabase, connectionHint, disconnectDatabase } from "./db.js";
import { purgeRejectedEnrollments } from "./routes/resources.js";

const config = loadConfig();
let stopped = false;

// Keeps trying until MongoDB answers. Meanwhile the API still runs and
// answers 503 "database not connected", so the website shows a clear error.
async function connectWithRetry() {
  for (let attempt = 1; !stopped; attempt++) {
    try {
      await connectDatabase(config.mongoUri);
      console.log("MongoDB connected");
      return;
    } catch (error) {
      const message = (error as Error).message;
      console.error(`MongoDB connection failed (attempt ${attempt}): ${message}`);
      console.error(connectionHint(message) + " Retrying in 15 seconds...");
      await new Promise((resolve) => setTimeout(resolve, 15000));
    }
  }
}

const { app, config: used } = createApp({ config });
const server = app.listen(used.port, used.host, () => {
  console.log(`Pocomat API: http://${used.host}:${used.port}`);
  if (used.enableSwagger) console.log(`Swagger Docs: http://${used.host}:${used.port}/api/docs`);
  console.log(`Email: ${used.smtp.host ? "SMTP " + used.smtp.host : "not configured (emails are printed here)"}`);
  console.log(
    `Uploads: ${used.cloudinary.cloudName && used.cloudinary.apiKey && used.cloudinary.apiSecret ? "Cloudinary" : used.production ? "NOT configured" : "local folder " + used.mediaDir}`,
  );
});
server.on("error", (error: NodeJS.ErrnoException) => {
  console.error(
    error.code === "EADDRINUSE"
      ? `Port ${used.port} is already in use. Stop the other server (or set PORT in .env) and try again.`
      : "Server failed to start: " + error.message,
  );
  process.exit(1);
});
void connectWithRetry();

// Every hour, delete enrollments that were rejected more than 24 hours ago.
const timer = setInterval(() => {
  purgeRejectedEnrollments()
    .then((n) => n && console.log(`Auto-deleted ${n} rejected enrollments older than 24h`))
    .catch((e: Error) => console.error("Auto-delete of rejected enrollments failed:", e.message));
}, 60 * 60 * 1000);

for (const signal of ["SIGTERM", "SIGINT"])
  process.on(signal, () => {
    stopped = true;
    clearInterval(timer);
    server.close(() => disconnectDatabase().finally(() => process.exit(0)));
    server.closeAllConnections();
  });
