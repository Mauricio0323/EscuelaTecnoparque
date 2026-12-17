import test from "node:test";
import assert from "node:assert/strict";
import { storage } from "../src/utils/storage.js";

const withStorage = (t) => {
  const original = globalThis.localStorage;
  const data = new Map();
  globalThis.localStorage = {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, String(value)),
    removeItem: (key) => data.delete(key),
  };
  t.after(() => {
    if (original === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = original;
  });
  return data;
};

test("recordar el correo no almacena una contraseña y elimina las credenciales anteriores", (t) => {
  const data = withStorage(t);
  data.set("savedPassword", "legacy-encrypted-password");
  data.set("savedEmail", "legacy-encrypted-email");
  storage.saveEmail("persona@example.test");
  assert.deepEqual([...data.entries()], [["rememberedEmail", "persona@example.test"]]);
});

test("al abrir el ingreso se limpian las contraseñas guardadas por versiones anteriores", (t) => {
  const data = withStorage(t);
  data.set("savedPassword", "legacy-encrypted-password");
  data.set("savedEmail", "legacy-encrypted-email");
  assert.equal(storage.getEmail(), null);
  assert.equal(data.size, 0);
});
