import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { randomBytes, createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { resolve, join } from "node:path";
import { fileURLToPath } from "node:url";

export function prepareEnvironment(directory, backend) {
  const envPath = join(directory, ".env");
  const existing = existsSync(envPath);
  let contents = readFileSync(existing ? envPath : join(directory, ".env.example"), "utf8");
  if (process.env.NODE_ENV === "production" || /^NODE_ENV\s*=\s*["']?production["']?\s*$/m.test(contents)) {
    throw new Error("npm run dev prepara un entorno local. Para producción configura el entorno y usa npm start.");
  }
  if (backend) {
    const secret = /^TOKEN_SECRET[ \t]*=[ \t]*(.*)$/m.exec(contents);
    if (!secret || !secret[1].trim() || /^["']{2}$/.test(secret[1].trim())) {
      const line = `TOKEN_SECRET=${randomBytes(32).toString("hex")}`;
      contents = secret ? contents.replace(secret[0], line) : `${contents.trimEnd()}\n${line}\n`;
    }
  }
  if (!existing) {
    writeFileSync(envPath, contents, { flag: "wx" });
    console.log("Entorno local creado:", envPath);
  } else if (contents !== readFileSync(envPath, "utf8")) {
    writeFileSync(envPath, contents);
    console.log("TOKEN_SECRET local generado.");
  }
}

export function prepareDependencies(directory, backend) {
  const lock = readFileSync(join(directory, "package-lock.json"));
  const fingerprint = createHash("sha256").update(lock).digest("hex");
  const marker = join(directory, "node_modules", ".local-lock-hash");
  const entry = join(directory, "node_modules", backend ? "nodemon/bin/nodemon.js" : "vite/bin/vite.js");
  const changed = existsSync(marker) && readFileSync(marker, "utf8") !== fingerprint;
  if (!existsSync(entry) || changed) {
    const npmCli = process.env.npm_execpath;
    if (!npmCli) throw new Error("Ejecuta esta preparación mediante npm run dev.");
    console.log("Instalando dependencias. La primera ejecución necesita conexión a Internet...");
    const result = spawnSync(process.execPath, [npmCli, "ci", "--no-audit", "--no-fund"], {
      cwd: directory, stdio: "inherit",
    });
    if (result.error) throw result.error;
    if (result.status !== 0) throw new Error("No se pudieron instalar las dependencias. Revisa la conexión y vuelve a ejecutar npm run dev.");
  }
  writeFileSync(marker, fingerprint);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    if (!process.argv[2] || !["back", "front"].includes(process.argv[2])) throw new Error("Indica back o front.");
    if (Number(process.versions.node.split(".")[0]) < 22) throw new Error("Este proyecto necesita Node.js 22 o superior.");
    const backend = process.argv[2] === "back";
    const directory = fileURLToPath(new URL(backend ? "../Back/" : "../Front/", import.meta.url));
    prepareEnvironment(directory, backend);
    prepareDependencies(directory, backend);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
