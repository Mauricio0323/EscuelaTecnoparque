// Importa Router de express, middlewares y controladores de autenticación
import { Router } from "express";
import {
  login,
  register,
  logout,
  profile,
  verifyToken,
  getAllRegisters,
  viewRegister,
  deleteRegisters,
  updateRegisters,
  validateAccessCode,
  registerEmployee,
  registerConsultant,
  changeDefaultPassword,
} from "../controllers/auth.controller.js";
import { authRequierd } from "../middlewares/validateToken.js";
import { validateSchema } from "../middlewares/validator.middleware.js";
import { registerSchema, loginSchema } from "../schemas/auth.schema.js";
import { requireRole } from "../middlewares/authorization.js";
import {
  allowOnlyIfNeedsPasswordChange
} from "../middlewares/forcePasswordChange.js";

// Inicializa el router de Express para las rutas de autenticación
const router = Router();

// Registra un nuevo usuario (solo admin)
router.post(
  "/register",
  authRequierd,
  requireRole("admin"),
  validateSchema(registerSchema),
  register
);

// Registra un nuevo empleado (público con código de acceso)
router.post("/register-employee", registerEmployee);

// Registra un nuevo consultor (solo admin)
router.post(
  "/register-consultant",
  authRequierd,
  requireRole("admin"),
  registerConsultant
);

// Obtiene todos los registros de usuarios (solo admin)
router.get("/registers", authRequierd, requireRole("admin"), getAllRegisters);

// Obtiene un registro específico por ID (solo admin)
router.get("/registers/:id", authRequierd, requireRole("admin"), viewRegister);

// Elimina un registro por ID (solo admin)
router.delete(
  "/registers/:id",
  authRequierd,
  requireRole("admin"),
  deleteRegisters
);

// Actualiza un registro por ID (solo admin)
router.put(
  "/registers/:id",
  authRequierd,
  requireRole("admin"),
  updateRegisters
);

// Inicia sesión (login) con validación de esquema (público)
router.post("/login", validateSchema(loginSchema), login);

// Cierra sesión (logout) (público)
router.post("/logout", logout);

// Verifica el token de autenticación (público)
router.get("/verify", verifyToken);

// Obtiene el perfil del usuario autenticado
router.get("/profile", authRequierd, profile);

// Valida un código de acceso (público)
router.post("/validate-access-code", validateAccessCode);

// Cambiar contraseña por defecto (usuarios con contraseña temporal)
router.post(
  "/change-password",
  authRequierd,
  allowOnlyIfNeedsPasswordChange,
  changeDefaultPassword
);

// Exporta el router para ser usado en la app principal
export default router;
