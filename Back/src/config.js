import { existsSync } from 'node:fs';
import { loadEnvFile } from 'node:process';
import { fileURLToPath } from 'node:url';

const envPath = fileURLToPath(new URL('../.env', import.meta.url));
if (existsSync(envPath)) loadEnvFile(envPath);

export const TOKEN_SECRET = process.env.TOKEN_SECRET;
export const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/Escuela';
export const PORT = Number(process.env.PORT || 5000);
export const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

if (!TOKEN_SECRET) {
    throw new Error('Configura TOKEN_SECRET en Back/.env o en las variables de entorno.');
}

if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
    throw new Error('PORT debe ser un puerto válido entre 1 y 65535.');
}
