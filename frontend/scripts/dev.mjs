import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const backend = path.join(root, "../Pocomat-Backend");

let nextCli;
try {
  const require = createRequire(path.join(root, "package.json"));
  nextCli = path.join(
    path.dirname(require.resolve("next/package.json")),
    "dist/bin/next",
  );
  createRequire(path.join(backend, "package.json")).resolve("tsx");
} catch {
  console.error(
    "Project dependencies are missing. Run `npm install` in both `frontend` and `Pocomat-Backend`, then `npm run dev`.",
  );
  process.exit(1);
}

const extra = process.argv.slice(2);
const nextArgs = [
  nextCli,
  "dev",
  ...(extra.includes("--hostname") || extra.includes("-H")
    ? []
    : ["--hostname", "127.0.0.1"]),
  ...(extra.includes("--port") || extra.includes("-p")
    ? []
    : ["--port", process.env.PORT || "3000"]),
  ...extra,
];

const children = [
  spawn(process.execPath, ["--watch", "--watch-path=src", "--import", "tsx", "src/index.ts"], {
    cwd: backend,
    stdio: "inherit",
  }),
  spawn(process.execPath, nextArgs, {
    cwd: root,
    stdio: "inherit",
  }),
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
