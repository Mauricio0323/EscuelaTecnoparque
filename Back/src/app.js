/**
 * @file app.js
 * @description Archivo principal de la aplicación backend. Configura el servidor Express, middlewares y rutas.
 */

import express from "express";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes.js";
//import tasksRoutes from "./routes/tasks.routes.js";
import peopleRoutes from "./routes/people.routes.js";
import testsRoutes from "./routes/tests.routes.js";
import companyRoutes from "./routes/company.routes.js";
import cors from "cors";
import { requirePasswordChange } from "./middlewares/forcePasswordChange.js";
import { FRONTEND_URL } from "./config.js";

// Inicializa la aplicación Express
const app = express();

// Configuración de CORS (Cross-Origin Resource Sharing)
// Permite solicitudes desde el frontend configurado en las variables de entorno
// `credentials: true` permite el envío de cookies de autenticación.
app.use(
  cors({
    origin: FRONTEND_URL,
    credentials: true,
  })
);

// Middleware para el registro de solicitudes HTTP en formato 'dev'
app.use(morgan("dev"));

// Middleware para parsear el cuerpo de las solicitudes con formato JSON.
app.use(express.json());

// Middleware para parsear las cookies de las solicitudes.
app.use(cookieParser());

// Middleware global para forzar cambio de contraseña
// Debe ir después de cookieParser() y antes de las rutas
app.use(requirePasswordChange);

// Rutas de la API
// Cada ruta se prefija con '/api' y se asocia a un conjunto de rutas específicas.
app.use("/api/companies", companyRoutes); // Rutas para la gestión de empresas
app.use("/api", authRoutes); // Rutas para autenticación (registro, login, etc.)
app.use("/api", peopleRoutes); // Rutas para la gestión de personas
app.use("/api", testsRoutes); // Rutas para la gestión de pruebas

export default app;
