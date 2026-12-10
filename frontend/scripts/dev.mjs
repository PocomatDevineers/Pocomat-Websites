import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("..", import.meta.url));
// The API lives next to this folder: ../Pocomat-Backend
const backend = path.join(root, "../Pocomat-Backend");
function vite(folder) {
  const require = createRequire(path.join(root, folder, "package.json"));
  return path.join(
    path.dirname(require.resolve("vite/package.json")),
    "bin/vite.js",
  );
}
let websiteCli, adminCli;
try {
  websiteCli = vite("website");
  adminCli = vite("admin");
  createRequire(path.join(backend, "package.json")).resolve("tsx");
} catch {
  console.error(
    "Project dependencies are missing. Run npm run install:all (in frontend), then npm run dev.",
  );
  process.exit(1);
}
const extra = process.argv.slice(2),
  websiteArgs = [
    websiteCli,
    ...(extra.includes("--host") ? [] : ["--host", "127.0.0.1"]),
    ...(extra.includes("--port") ? [] : ["--port", "5173"]),
    ...extra,
  ];
const children = [
  spawn(process.execPath, ["--watch", "--import", "tsx", "src/index.ts"], {
    cwd: backend,
    stdio: "inherit",
  }),
  spawn(process.execPath, websiteArgs, {
    cwd: path.join(root, "website"),
    stdio: "inherit",
  }),
  spawn(
    process.execPath,
    [
      adminCli,
      "--host",
      "127.0.0.1",
      "--port",
      process.env.ADMIN_PORT || "5174",
      "--strictPort",
    ],
    { cwd: path.join(root, "admin"), stdio: "inherit" },
  ),
];
let stopping = false;
function stop(code = 0) {
  if (stopping) return;
  stopping = true;
  for (const child of children) child.kill("SIGTERM");
  setTimeout(() => process.exit(code), 250);
}
for (const child of children) {
  child.on("error", (e) => {
    console.error(e.message);
    stop(1);
  });
  child.on("exit", (code) => {
    if (!stopping) stop(code || 0);
  });
}
process.on("SIGINT", () => stop());
process.on("SIGTERM", () => stop());
