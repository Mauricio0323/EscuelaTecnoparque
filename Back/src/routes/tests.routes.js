// Importa Router de express y los controladores de tests
import { Router } from "express";
import {
  createTests,
  getTests,
  getTest,
  deleteTest,
  updateTest,
  analyzeTestResults,
} from "../controllers/tests.controller.js";
import { authRequierd } from "../middlewares/validateToken.js";
import {
  applyRoleFilters,
  validateAccess,
  requireRole,
} from "../middlewares/authorization.js";

// Inicializa el router de Express para las rutas de tests
const router = Router();

// Obtiene todos los tests filtrados por rol
// Admin: ve todos, ConsultorEmpresa: ve de su empresa, Empleado: ve solo los suyos
router.get("/tests", authRequierd, applyRoleFilters("tests"), getTests);
// Analiza los resultados de un test con validación de acceso
router.get(
  "/tests/:id/analyze",
  authRequierd,
  validateAccess({
    roles: ["admin", "consultorEmpresa", "empleado"],
    checkCompany: true,
    checkOwnership: true,
    resourceType: "test",
  }),
  analyzeTestResults
);

// Obtiene un test específico por ID con validación de acceso
router.get(
  "/tests/:id",
  authRequierd,
  validateAccess({
    roles: ["admin", "consultorEmpresa", "empleado"],
    checkCompany: true,
    checkOwnership: true,
    resourceType: "test",
  }),
  getTest
);

// Crea un nuevo test (todos los roles autenticados)
router.post("/tests", authRequierd, createTests);

// Elimina un test por ID
// Admin: puede eliminar cualquiera, ConsultorEmpresa: de su empresa, Empleado: no puede eliminar
router.delete(
  "/tests/:id",
  authRequierd,
  validateAccess({
    roles: ["admin", "consultorEmpresa"],
    checkCompany: true,
    resourceType: "test",
  }),
  deleteTest
);

// Actualiza un test por ID con validación de acceso
router.put(
  "/tests/:id",
  authRequierd,
  validateAccess({
    roles: ["admin", "consultorEmpresa", "empleado"],
    checkCompany: true,
    checkOwnership: true,
    resourceType: "test",
  }),
  updateTest
);

// Exporta el router para ser usado en la app principal
export default router;
