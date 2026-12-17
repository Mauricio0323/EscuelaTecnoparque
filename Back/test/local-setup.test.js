import test from "node:test";
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { execFileSync } from "node:child_process";
import bcrypt from "bcryptjs";
import User from "../src/models/user.model.js";
import People from "../src/models/people.models.js";
import Tests from "../src/models/tests.models.js";

const initialPassword = randomBytes(24).toString("base64url");
process.env.TOKEN_SECRET = randomBytes(32).toString("hex");
process.env.BOOTSTRAP_ADMIN_EMAIL = "setup-check@example.test";
process.env.BOOTSTRAP_ADMIN_PASSWORD = initialPassword;
process.env.BOOTSTRAP_ADMIN_USERNAME = "setup-check";
const { createDefaultUser } = await import("../src/libs/createDefaultUser.js");
const { registerConsultant } = await import("../src/controllers/auth.controller.js");
const { getPeoples } = await import("../src/controllers/people.controller.js");
const { getTests } = await import("../src/controllers/tests.controller.js");

const response = () => ({
  statusCode: 200,
  status(code) { this.statusCode = code; return this; },
  json(body) { this.body = body; return this; },
});

test("el inicio no reemplaza la contraseña de un administrador existente", async (t) => {
  t.mock.method(User, "findOne", async () => ({ role: "admin", password: "existing-hash" }));
  const create = t.mock.method(User, "create", async () => { throw new Error("No debe crear usuarios"); });
  await createDefaultUser();
  assert.equal(create.mock.callCount(), 0);
});

test("el administrador inicial usa la contraseña del entorno y la guarda con bcrypt", async (t) => {
  let created;
  t.mock.method(User, "findOne", async () => null);
  t.mock.method(User, "create", async (user) => { created = user; });
  await createDefaultUser();
  assert.equal(created.email, "setup-check@example.test");
  assert.equal(created.role, "admin");
  assert.notEqual(created.password, initialPassword);
  assert.equal(await bcrypt.compare(initialPassword, created.password), true);
});

test("el inicio no promueve a administrador un correo con otro rol", async (t) => {
  t.mock.method(User, "findOne", async () => ({ role: "empleado" }));
  await assert.rejects(createDefaultUser, /sin rol administrador/);
});

test("el registro de consultores no usa una contraseña fija cuando falta la contraseña", async () => {
  const res = response();
  await registerConsultant({ body: { companyRef: "company-id" } }, res);
  assert.equal(res.statusCode, 400);
  assert.match(res.body.message, /contraseña/);
});

test("la URL no sobrescribe el filtro obligatorio de empresa en personas", async (t) => {
  let query;
  t.mock.method(People, "find", (filters) => {
    query = filters;
    return { populate() { return this; }, async exec() { return []; } };
  });
  const res = response();
  await getPeoples({ filters: { company: "own-company" }, query: { company: "other-company", names: "Persona" } }, res);
  assert.equal(res.statusCode, 200);
  assert.equal(query.company, "own-company");
  assert.equal(query.names, "Persona");
});

test("la URL no sobrescribe los filtros de usuario y empresa en pruebas", async (t) => {
  let query;
  t.mock.method(Tests, "find", (filters) => {
    query = filters;
    return { populate() { return this; }, async sort() { return []; } };
  });
  const res = response();
  await getTests({ filters: { user: "own-person", company: "own-company" }, query: { user: "other-person", company: "other-company" } }, res);
  assert.equal(res.statusCode, 200);
  assert.equal(query.user, "own-person");
  assert.equal(query.company, "own-company");
});

test("la configuración rechaza un TOKEN_SECRET vacío", () => {
  const configUrl = new URL("../src/config.js", import.meta.url).href;
  assert.throws(() => execFileSync(process.execPath, ["--input-type=module", "-e", `await import(${JSON.stringify(configUrl)})`], {
    env: { ...process.env, TOKEN_SECRET: "" }, stdio: "pipe",
  }), (error) => error.status !== 0 && error.stderr.toString().includes("TOKEN_SECRET"));
});

test("las credenciales compartidas de prueba se rechazan en producción y con MongoDB remoto", () => {
  const configUrl = new URL("../src/config.js", import.meta.url).href;
  for (const overrides of [
    { NODE_ENV: "production", MONGO_URI: "mongodb://127.0.0.1:27017/Escuela" },
    { NODE_ENV: "development", MONGO_URI: "mongodb://database.example.test/Escuela" },
  ]) {
    assert.throws(() => execFileSync(process.execPath, ["--input-type=module", "-e", `await import(${JSON.stringify(configUrl)})`], {
      env: {
        ...process.env,
        ...overrides,
        BOOTSTRAP_ADMIN_EMAIL: "admin@local.test",
        BOOTSTRAP_ADMIN_PASSWORD: "AdminLocal123!",
      }, stdio: "pipe",
    }), (error) => error.status !== 0 && error.stderr.toString().includes("solo se permite con MongoDB local"));
  }
});
