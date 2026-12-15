// Swagger UI (/api/docs) and OpenAPI JSON (/api/docs.json).
import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import { createApp } from "../src/app.js";
import { loadConfig } from "../src/config.js";
import { resources } from "../src/routes/resources.js";
import { client, startHarness, type Harness } from "./helpers.js";

let h: Harness;
let call: ReturnType<typeof client>;
before(async () => {
  h = await startHarness();
  call = client(h);
});
after(() => h.stop());

test("OpenAPI JSON at /api/docs.json documents core, Cloudinary and resource endpoints", async () => {
  const res = await call("GET", "/api/docs.json");
  assert.equal(res.status, 200);
  assert.equal(res.data.openapi, "3.0.3");
  assert.equal(res.data.info.title, "Pocomat API");

  const paths = res.data.paths as Record<string, Record<string, unknown>>;
  for (const required of [
    "/api/health",
    "/api/content",
    "/api/status",
    "/api/admin/session",
    "/api/admin/login",
    "/api/admin/media",
    "/api/upload",
    "/api/upload/multiple",
    "/api/ca-certificates/verify/{code}",
    "/api/wd-team/import-original",
  ]) {
    assert.ok(paths[required], `missing OpenAPI path: ${required}`);
  }

  for (const def of resources) {
    assert.ok(paths[`/api/${def.key}`], `missing resource path: /api/${def.key}`);
    assert.ok(paths[`/api/${def.key}/{id}`], `missing item path: /api/${def.key}/{id}`);
  }
});

test("Swagger UI is served at /api/docs/ with external init script", async () => {
  const html = await call("GET", "/api/docs/");
  assert.equal(html.status, 200);
  assert.match(String(html.data), /Pocomat API Docs/);
  assert.match(String(html.data), /swagger-ui-init\.js/);

  const initJs = await call("GET", "/api/docs/swagger-ui-init.js");
  assert.equal(initJs.status, 200);
  assert.match(String(initJs.data), /Pocomat API/);
});

test("Swagger UI and OpenAPI JSON are disabled in production by default", async () => {
  const { app } = createApp({ config: loadConfig({ NODE_ENV: "production" }) });
  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  const { port } = server.address() as AddressInfo;
  try {
    const jsonRes = await fetch(`http://127.0.0.1:${port}/api/docs.json`);
    const uiRes = await fetch(`http://127.0.0.1:${port}/api/docs/`);
    assert.equal(jsonRes.status, 404);
    assert.equal(uiRes.status, 404);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
