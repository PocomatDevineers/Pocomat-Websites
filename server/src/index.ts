import "dotenv/config";
import { createApp } from "./app.js";
const port = Number(process.env.PORT || 4000);
const host = process.env.HOST || "127.0.0.1";
const server = createApp().listen(port, host, () =>
  console.log(`Pocomat Devineers: http://${host}:${port}`),
);
for (const signal of ["SIGTERM", "SIGINT"])
  process.on(signal, () => server.close(() => process.exit(0)));
