import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { prepareEnvironment } from "./prepare-local.mjs";

function workspace(t, contents) {
  const path = mkdtempSync(join(tmpdir(), "escuela-setup-"));
  writeFileSync(join(path, ".env.example"), contents);
  t.after(() => rmSync(path, { recursive: true, force: true }));
  return path;
}

test("dos instalaciones generan secretos distintos y repetir no cambia el entorno", (t) => {
  const first = workspace(t, "NODE_ENV=development\nTOKEN_SECRET=\n");
  const second = workspace(t, "NODE_ENV=development\nTOKEN_SECRET=\n");
  prepareEnvironment(first, true);
  prepareEnvironment(second, true);
  const a = readFileSync(join(first, ".env"), "utf8");
  const b = readFileSync(join(second, ".env"), "utf8");
  assert.match(a, /TOKEN_SECRET=[a-f0-9]{64}/);
  assert.notEqual(a, b);
  prepareEnvironment(first, true);
  assert.equal(readFileSync(join(first, ".env"), "utf8"), a);
});

test("se respetan las direcciones y credenciales de un entorno existente", (t) => {
  const path = workspace(t, "TOKEN_SECRET=\n");
  const existing = "NODE_ENV=development\nPORT=5005\nTOKEN_SECRET=existing-secret-value\nBOOTSTRAP_ADMIN_PASSWORD=custom-value\n";
  writeFileSync(join(path, ".env"), existing);
  prepareEnvironment(path, true);
  assert.equal(readFileSync(join(path, ".env"), "utf8"), existing);
});

test("la preparación de desarrollo rechaza una configuración de producción", (t) => {
  const path = workspace(t, "NODE_ENV=production\nTOKEN_SECRET=\n");
  assert.throws(() => prepareEnvironment(path, true), /producción/);
});
