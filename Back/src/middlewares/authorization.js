import Tests from "../models/tests.models.js";
import People from "../models/people.models.js";
//import Tasks from "../models/tasks.models.js";
import { logAccessDenied, logCrossCompanyAccess } from "./securityLogger.js";

// 1. MIDDLEWARE DE ROLES
// Verifica que el usuario tenga uno de los roles permitidos
export const requireRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        message: "Usuario no autenticado",
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      logAccessDenied(
        req,
        `Rol requerido: ${allowedRoles.join(", ")} | Rol actual: ${
          req.user.role
        }`
      );
      return res.status(403).json({
        message: "Acceso denegado. No tienes permisos para esta acción.",
        requiredRoles: allowedRoles,
        yourRole: req.user.role,
      });
    }

    next();
  };
};

// 2. MIDDLEWARE DE EMPRESA
// Valida que consultorEmpresa solo acceda a datos de SU empresa
export const checkCompanyAccess = (getCompanyId) => {
  return async (req, res, next) => {
    try {
      // Admin tiene acceso a todo
      if (req.user.role === "admin") {
        return next();
      }

      // Empleado no puede acceder a datos de empresa
      if (req.user.role === "empleado") {
        return res.status(403).json({
          message: "No tienes acceso a datos de empresa",
        });
      }

      // ConsultorEmpresa: validar que acceda solo a SU empresa
      if (req.user.role === "consultorEmpresa") {
        // Obtener el ID de empresa del recurso solicitado
        const resourceCompanyId =
          req.user.role === "admin"
            ? null // Admin no necesita validación
            : typeof getCompanyId === "function"
            ? await getCompanyId(req)
            : req.params.companyId || req.body.company;

        if (!resourceCompanyId) {
          return res.status(400).json({
            message: "No se pudo determinar la empresa del recurso",
          });
        }

        // Verificar que sea SU empresa
        if (resourceCompanyId.toString() !== req.user.companyRef.toString()) {
          logCrossCompanyAccess(
            req.user.id,
            req.user.role,
            req.user.companyRef,
            resourceCompanyId,
            "Recurso genérico"
          );
          return res.status(403).json({
            message: "Solo puedes acceder a datos de tu propia empresa",
          });
        }
      }

      next();
    } catch (error) {
      res.status(500).json({
        message: "Error al verificar acceso a empresa",
        error: error.message,
      });
    }
  };
};

// 3. MIDDLEWARE DE OWNERSHIP (Pruebas)
// Valida que el empleado solo acceda a SUS propias pruebas
export const checkTestOwnership = async (req, res, next) => {
  try {
    // Admin y consultorEmpresa pasan (se valida empresa después)
    if (req.user.role !== "empleado") {
      return next();
    }

    // Empleado: solo puede ver SUS pruebas
    const testId = req.params.id || req.params.testId;

    if (!testId) {
      return res.status(400).json({
        message: "ID de prueba no proporcionado",
      });
    }

    const test = await Tests.findById(testId).select("user company");

    if (!test) {
      return res.status(404).json({
        message: "Prueba no encontrada",
      });
    }

    // Verificar que la prueba pertenezca al empleado
    if (test.user.toString() !== req.user.peopleRef.toString()) {
      logAccessDenied(req, "Intento de acceso a prueba de otro empleado");
      return res.status(403).json({
        message: "No tienes permiso para acceder a esta prueba",
      });
    }

    // Guardar datos de la prueba en req para usarlos después
    req.testData = test;
    next();
  } catch (error) {
    res.status(500).json({
      message: "Error al verificar propiedad de prueba",
      error: error.message,
    });
  }
};

// 4. MIDDLEWARE DE OWNERSHIP (Empleados)
// Valida que empleado solo acceda a SU propio perfil
export const checkEmployeeOwnership = async (req, res, next) => {
  try {
    // Admin y consultorEmpresa pasan (se valida empresa después)
    if (req.user.role !== "empleado") {
      return next();
    }

    // Empleado: solo puede ver SU perfil
    const employeeId = req.params.id || req.params.employeeId;

    if (!employeeId) {
      return res.status(400).json({
        message: "ID de empleado no proporcionado",
      });
    }

    // Verificar que sea SU propio ID
    if (employeeId !== req.user.peopleRef.toString()) {
      logAccessDenied(req, "Intento de acceso a perfil de otro empleado");
      return res.status(403).json({
        message: "Solo puedes acceder a tu propio perfil",
      });
    }

    next();
  } catch (error) {
    res.status(500).json({
      message: "Error al verificar propiedad de empleado",
      error: error.message,
    });
  }
};

// 5. FILTRO AUTOMÁTICO DE DATOS
// Agrega filtros automáticos según el rol del usuario
export const applyRoleFilters = (resourceType = "generic") => {
  return (req, res, next) => {
    const baseQuery = {};

    // Admin: ve todo, no filtra
    if (req.user.role === "admin") {
      req.filters = baseQuery;
      return next();
    }

    // ConsultorEmpresa: solo ve datos de su empresa
    if (req.user.role === "consultorEmpresa") {
      req.filters = {
        ...baseQuery,
        company: req.user.companyRef,
      };
      return next();
    }

    // Empleado: filtrado depende del tipo de recurso
    if (req.user.role === "empleado") {
      console.log("Empleado detectado - resourceType:", resourceType);

      switch (resourceType) {
        case "tests":
          // Tests.user apunta a People._id
          req.filters = {
            ...baseQuery,
            user: req.user.peopleRef,
          };
          console.log("Filtros TESTS aplicados:", req.filters);
          console.log(
            "peopleRef tipo:",
            typeof req.user.peopleRef,
            req.user.peopleRef
          );
          break;

        case "people":
          // People._id debe ser igual al peopleRef del usuario
          req.filters = {
            ...baseQuery,
            _id: req.user.peopleRef,
          };
          break;

        case "tasks":
          // Tasks.user apunta a User._id
          req.filters = {
            ...baseQuery,
            user: req.user.id,
          };
          break;

        default:
          // Por defecto, usar peopleRef (para tests)
          req.filters = {
            ...baseQuery,
            user: req.user.peopleRef,
          };
      }
      return next();
    }

    next();
  };
};

// 6. HELPERS PARA VALIDACIONES COMUNES

// Verifica si el usuario puede eliminar empleados
export const canDeleteEmployee = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Solo administradores pueden eliminar empleados",
    });
  }
  next();
};

// Verifica si el usuario puede registrar empleados manualmente
export const canRegisterEmployee = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Solo administradores pueden registrar empleados manualmente",
    });
  }
  next();
};

// Verifica si el usuario puede descargar Excel completo
export const canDownloadFullExcel = (req, res, next) => {
  if (req.user.role === "empleado") {
    return res.status(403).json({
      message: "No tienes permiso para descargar reportes completos",
    });
  }
  next();
};

// 7. VALIDACIÓN COMBINADA (Para endpoints complejos)
// Valida múltiples condiciones en una sola función
export const validateAccess = (options = {}) => {
  const {
    roles = [], // Roles permitidos
    checkCompany = false, // Si debe verificar empresa
    checkOwnership = false, // Si debe verificar ownership
    resourceType = null, // 'test', 'employee' o 'task'
  } = options;

  return async (req, res, next) => {
    try {
      // 1. Verificar autenticación
      if (!req.user) {
        return res.status(401).json({
          message: "Usuario no autenticado",
        });
      }

      // 2. Verificar rol
      if (roles.length > 0 && !roles.includes(req.user.role)) {
        return res.status(403).json({
          message: "No tienes permisos para esta acción",
          requiredRoles: roles,
        });
      }

      // 3. Verificar ownership (si aplica)
      if (checkOwnership && req.user.role === "empleado") {
        const resourceId =
          req.params.id || req.params.testId || req.params.employeeId;

        if (resourceType === "test") {
          const test = await Tests.findById(resourceId).select("user");
          if (!test || test.user.toString() !== req.user.peopleRef.toString()) {
            return res.status(403).json({
              message: "No tienes acceso a este recurso",
            });
          }
        } else if (resourceType === "task") {
          const task = await Tasks.findById(resourceId).select("user");
          if (!task || task.user.toString() !== req.user.id.toString()) {
            return res.status(403).json({
              message: "No tienes acceso a esta tarea",
            });
          }
        } else if (resourceType === "employee") {
          if (resourceId !== req.user.peopleRef.toString()) {
            return res.status(403).json({
              message: "Solo puedes acceder a tu propio perfil",
            });
          }
        }
      }

      // 4. Verificar empresa (si aplica)
      if (checkCompany && req.user.role === "consultorEmpresa") {
        const resourceId =
          req.params.id || req.params.testId || req.params.employeeId;
        let resource;

        if (resourceType === "test") {
          resource = await Tests.findById(resourceId).select("company");
        } else if (resourceType === "task") {
          resource = await Tasks.findById(resourceId).select("company");
        } else if (resourceType === "employee") {
          resource = await People.findById(resourceId).select("company");
        }

        if (
          !resource ||
          resource.company.toString() !== req.user.companyRef.toString()
        ) {
          return res.status(403).json({
            message: "Solo puedes acceder a recursos de tu empresa",
          });
        }
      }

      next();
    } catch (error) {
      res.status(500).json({
        message: "Error al validar acceso",
        error: error.message,
      });
    }
  };
};
