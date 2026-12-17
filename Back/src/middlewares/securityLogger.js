/**
 * Middleware de logging de seguridad
 * Registra intentos de acceso denegado y eventos de seguridad importantes
 */

/**
 * Logger de accesos denegados
 * Registra cuando un usuario intenta acceder a un recurso sin permisos
 */
export const logAccessDenied = (req, reason = "Acceso denegado") => {
  const timestamp = new Date().toISOString();
  const user = req.user
    ? `${req.user.id} (${req.user.role})`
    : "No autenticado";
  const path = req.path;
  const method = req.method;
  const ip = req.ip || req.connection.remoteAddress;

  console.warn(
    ` [${timestamp}] ACCESO DENEGADO - Usuario: ${user} | Ruta: ${method} ${path} | IP: ${ip} | Razón: ${reason}`
  );
};

/**
 * Logger de autenticación exitosa
 */
export const logAuthSuccess = (user, ip) => {
  const timestamp = new Date().toISOString();
  console.log(
    ` [${timestamp}] LOGIN EXITOSO - Usuario: ${user.email} (${user.role}) | IP: ${ip}`
  );
};

/**
 * Logger de autenticación fallida
 */
export const logAuthFailure = (
  email,
  ip,
  reason = "Credenciales inválidas"
) => {
  const timestamp = new Date().toISOString();
  console.warn(
    ` [${timestamp}] LOGIN FALLIDO - Email: ${email} | IP: ${ip} | Razón: ${reason}`
  );
};

/**
 * Logger de creación de recursos
 */
export const logResourceCreated = (
  resourceType,
  resourceId,
  userId,
  userRole
) => {
  const timestamp = new Date().toISOString();
  console.log(
    `[${timestamp}] RECURSO CREADO - Tipo: ${resourceType} | ID: ${resourceId} | Por: ${userId} (${userRole})`
  );
};

/**
 * Logger de eliminación de recursos
 */
export const logResourceDeleted = (
  resourceType,
  resourceId,
  userId,
  userRole
) => {
  const timestamp = new Date().toISOString();
  console.warn(
    ` [${timestamp}] RECURSO ELIMINADO - Tipo: ${resourceType} | ID: ${resourceId} | Por: ${userId} (${userRole})`
  );
};

/**
 * Logger de actualización de recursos sensibles
 */
export const logSensitiveUpdate = (
  resourceType,
  resourceId,
  userId,
  userRole,
  changes
) => {
  const timestamp = new Date().toISOString();
  console.log(
    ` [${timestamp}] ACTUALIZACIÓN SENSIBLE - Tipo: ${resourceType} | ID: ${resourceId} | Por: ${userId} (${userRole}) | Cambios: ${JSON.stringify(
      changes
    )}`
  );
};

/**
 * Logger de cambios de rol
 */
export const logRoleChange = (targetUserId, oldRole, newRole, adminId) => {
  const timestamp = new Date().toISOString();
  console.warn(
    ` [${timestamp}] CAMBIO DE ROL - Usuario: ${targetUserId} | De: ${oldRole} → A: ${newRole} | Por Admin: ${adminId}`
  );
};

/**
 * Logger de intentos de acceso a recursos de otras empresas
 */
export const logCrossCompanyAccess = (
  userId,
  userRole,
  userCompany,
  targetCompany,
  resourceType
) => {
  const timestamp = new Date().toISOString();
  console.warn(
    ` [${timestamp}] INTENTO ACCESO CROSS-COMPANY - Usuario: ${userId} (${userRole}) | Su empresa: ${userCompany} | Empresa objetivo: ${targetCompany} | Recurso: ${resourceType}`
  );
};

/**
 * Middleware para registrar todas las peticiones a rutas protegidas
 */
export const logProtectedRouteAccess = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const user = req.user
    ? `${req.user.id} (${req.user.role})`
    : "No autenticado";
  const path = req.path;
  const method = req.method;

  console.log(
    ` [${timestamp}] ACCESO RUTA PROTEGIDA - Usuario: ${user} | Ruta: ${method} ${path}`
  );

  next();
};

/**
 * Middleware para capturar errores 403 y registrarlos
 */
export const logForbiddenErrors = (err, req, res, next) => {
  if (err.status === 403 || res.statusCode === 403) {
    logAccessDenied(req, err.message || "Forbidden");
  }
  next(err);
};

/**
 * Logger de validación de tokens fallida
 */
export const logInvalidToken = (token, ip, reason = "Token inválido") => {
  const timestamp = new Date().toISOString();
  console.warn(
    `[${timestamp}] TOKEN INVÁLIDO - Token: ${token?.substring(
      0,
      20
    )}... | IP: ${ip} | Razón: ${reason}`
  );
};

/**
 * Logger de registro de nuevos usuarios
 */
export const logUserRegistration = (email, role, createdBy) => {
  const timestamp = new Date().toISOString();
  console.log(
    `👤 [${timestamp}] USUARIO REGISTRADO - Email: ${email} | Rol: ${role} | Creado por: ${createdBy}`
  );
};

/**
 * Logger de eliminación de usuarios
 */
export const logUserDeletion = (userId, email, deletedBy) => {
  const timestamp = new Date().toISOString();
  console.warn(
    `👤🗑️ [${timestamp}] USUARIO ELIMINADO - ID: ${userId} | Email: ${email} | Eliminado por: ${deletedBy}`
  );
};

/**
 * Estadísticas de acceso (opcional, para análisis)
 */
const accessStats = {
  denied: 0,
  granted: 0,
  lastReset: new Date(),
};

export const getAccessStats = () => {
  return {
    ...accessStats,
    uptime: Date.now() - accessStats.lastReset.getTime(),
  };
};

export const incrementDenied = () => {
  accessStats.denied++;
};

export const incrementGranted = () => {
  accessStats.granted++;
};

export const resetStats = () => {
  accessStats.denied = 0;
  accessStats.granted = 0;
  accessStats.lastReset = new Date();
};
