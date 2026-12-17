/**
 * @file config.js
 * @description Archivo de configuración que contiene variables globales para la aplicación backend.
 */

import dotenv from "dotenv";
import { fileURLToPath } from "node:url";

// Cargar variables de entorno desde el archivo .env
dotenv.config({ path: fileURLToPath(new URL("../.env", import.meta.url)), quiet: true });

/**
 * Puerto del servidor
 * @type {number}
 */
export const PORT = Number(process.env.PORT || 5000);
export const HOST = process.env.HOST || (process.env.NODE_ENV === "production" ? "0.0.0.0" : "localhost");

/**
 * URI de conexión a MongoDB
 * @type {string}
 */
export const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/Escuela";

/**
 * Secreto utilizado para firmar y verificar tokens de autenticación (JWT).
 * @type {string}
 */
export const TOKEN_SECRET = process.env.TOKEN_SECRET;

/**
 * URL del frontend para configuración de CORS
 * @type {string}
 */
export const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";
export const BOOTSTRAP_ADMIN_EMAIL = process.env.BOOTSTRAP_ADMIN_EMAIL?.trim();
export const BOOTSTRAP_ADMIN_USERNAME = process.env.BOOTSTRAP_ADMIN_USERNAME?.trim() || "admin";
export const BOOTSTRAP_ADMIN_PASSWORD = process.env.BOOTSTRAP_ADMIN_PASSWORD;

if (BOOTSTRAP_ADMIN_EMAIL === "admin@local.test" && BOOTSTRAP_ADMIN_PASSWORD === "AdminLocal123!") {
  const localMongo = /^mongodb:\/\/(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?\//.test(MONGO_URI);
  if (process.env.NODE_ENV === "production" || !localMongo) {
    throw new Error("La cuenta de prueba compartida solo se permite con MongoDB local en desarrollo.");
  }
}

/**
 * Validación de variables de entorno críticas
 */
if (!TOKEN_SECRET || TOKEN_SECRET.length < 32 || TOKEN_SECRET === "CAMBIAR_ESTA_CLAVE_EN_PRODUCCION") {
  throw new Error("Configura TOKEN_SECRET en Back/.env con una clave aleatoria de al menos 32 caracteres.");
}

if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
  throw new Error("PORT debe estar entre 1 y 65535.");
}
const frontend = new URL(FRONTEND_URL);
if (!["http:", "https:"].includes(frontend.protocol) || frontend.origin !== FRONTEND_URL) {
  throw new Error("FRONTEND_URL debe ser un origen HTTP(S), sin ruta ni barra final.");
}
if (Boolean(BOOTSTRAP_ADMIN_EMAIL) !== Boolean(BOOTSTRAP_ADMIN_PASSWORD)) {
  throw new Error("Configura juntos BOOTSTRAP_ADMIN_EMAIL y BOOTSTRAP_ADMIN_PASSWORD, o deja ambos vacíos.");
}
if (BOOTSTRAP_ADMIN_EMAIL && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(BOOTSTRAP_ADMIN_EMAIL)) {
  throw new Error("BOOTSTRAP_ADMIN_EMAIL debe ser un correo válido.");
}
if (BOOTSTRAP_ADMIN_PASSWORD && (BOOTSTRAP_ADMIN_PASSWORD.length < 12 || Buffer.byteLength(BOOTSTRAP_ADMIN_PASSWORD) > 72)) {
  throw new Error("BOOTSTRAP_ADMIN_PASSWORD debe tener al menos 12 caracteres y como máximo 72 bytes.");
}
