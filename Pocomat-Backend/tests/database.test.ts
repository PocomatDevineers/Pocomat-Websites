// When MongoDB is down the API answers at once with 503 and a clear message
// (instead of hanging or crashing), and the health check reports it.
import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import { client, startHarness, type Harness } from "./helpers.js";
import { connectionHint } from "../src/db.js";

let h: Harness;
before(async () => {
  h = await startHarness();
});
after(() => h.stop());

test("health check reports the database; API calls get 503 while it is down", async () => {
  const call = client(h);
  assert.deepEqual((await call("GET", "/api/health")).data, { status: "ok", database: "connected" });
  await mongoose.disconnect();
  try {
    const health = await call("GET", "/api/health");
    assert.equal(health.status, 503);
    assert.equal(health.data.database, "disconnected");
    for (const [method, url] of [["GET", "/api/content"], ["GET", "/api/wd-team"], ["POST", "/api/wd-contacts"], ["POST", "/api/admin/request-otp"]]) {
      const started = Date.now();
      const res = await call(method, url, method === "POST" ? {} : undefined);
      assert.equal(res.status, 503, url);
      assert.match(res.data.message, /database is not connected/);
      assert.ok(Date.now() - started < 2000, url + " answers at once");
    }
  } finally {
    await mongoose.connect(h.mongoUri);
  }
  assert.equal((await call("GET", "/api/health")).status, 200, "works again after reconnecting");
});

test("connection errors come with a plain fix", () => {
  assert.match(connectionHint("Could not connect ... IP that isn't whitelisted"), /Network Access/);
  assert.match(connectionHint("bad auth : authentication failed"), /password/);
  assert.match(connectionHint("querySrv ENOTFOUND _mongodb._tcp.x"), /internet connection/);
});
