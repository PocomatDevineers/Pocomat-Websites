import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

for (const folder of ["website", "admin", "../Pocomat-Backend"]) {
  test(`${folder} lockfile contains registry packages without local links`, async () => {
    const root = new URL(`../${folder}/`, import.meta.url);
    const manifest = JSON.parse(
      await readFile(new URL("package.json", root), "utf8"),
    );
    const lock = JSON.parse(
      await readFile(new URL("package-lock.json", root), "utf8"),
    );
    for (const [key, value] of Object.entries(lock.packages)) {
      assert.ok(!value.link, `${key} must not be a symbolic link`);
      assert.ok(
        !key.includes("../"),
        `${key} must not refer outside the project`,
      );
      if (key && value.resolved) {
        assert.match(
          value.resolved,
          /^https:\/\/registry\.npmjs\.org\//,
          `${key} needs a portable registry URL`,
        );
      }
    }
    for (const name of Object.keys({
      ...manifest.dependencies,
      ...manifest.devDependencies,
    })) {
      const entry = lock.packages[`node_modules/${name}`];
      assert.ok(entry?.version, `${name} needs a registry version`);
      assert.ok(entry?.integrity, `${name} needs an integrity hash`);
    }
  });
}
