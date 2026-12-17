// Importa Router de express y los controladores de personas
import { Router } from "express";
import {
  createPeople,
  getPeoples,
  getPeople,
  deletePeople,
  updatePeople,
  getPeopleByDocNumber,
} from "../controllers/people.controller.js";
import { authRequierd } from "../middlewares/validateToken.js";
import {
  requireRole,
  applyRoleFilters,
  validateAccess,
  checkCompanyAccess,
} from "../middlewares/authorization.js";

// Inicializa el router de Express para las rutas de personas
const router = Router();

// Obtiene todas las personas filtradas por rol
// Admin: ve todas, ConsultorEmpresa: ve de su empresa, Empleado: ve solo su perfil
router.get("/people", authRequierd, applyRoleFilters("people"), getPeoples);

// Obtiene una persona por ID con validación de acceso
// Admin: cualquier persona, ConsultorEmpresa: de su empresa, Empleado: solo su perfil
router.get(
  "/people/:id",
  authRequierd,
  validateAccess({
    roles: ["admin", "consultorEmpresa", "empleado"],
    checkCompany: true,
    checkOwnership: true,
    resourceType: "employee",
  }),
  getPeople
);

// Crea una nueva persona (solo admin)
router.post("/people", authRequierd, requireRole("admin"), createPeople);

// Elimina una persona por ID (solo admin)
router.delete("/people/:id", authRequierd, requireRole("admin"), deletePeople);

// Actualiza una persona por ID
// Admin: cualquier persona, Empleado: solo su propio perfil
router.put(
  "/people/:id",
  authRequierd,
  validateAccess({
    roles: ["admin", "empleado"],
    checkOwnership: true,
    resourceType: "employee",
  }),
  updatePeople
);

// Busca una persona por número de documento
// Admin: puede buscar cualquiera, ConsultorEmpresa: solo de su empresa
router.get(
  "/people/search/:docNumber",
  authRequierd,
  requireRole("admin", "consultorEmpresa"),
  checkCompanyAccess((req) => req.body.company),
  getPeopleByDocNumber
);

// Exporta el router para ser usado en la app principal
export default router;
