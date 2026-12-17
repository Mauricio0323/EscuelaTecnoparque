/**
 * Middleware para forzar cambio de contraseña
 * Cuando un usuario es creado por admin con contraseña por defecto,
 * debe cambiarla antes de poder acceder a otras rutas
 */

/**
 * Middleware que verifica si el usuario necesita cambiar su contraseña
 * Si defaultPasswordSet es false (contraseña por defecto), solo permite:
 * - GET /api/profile (para ver su perfil)
 * - POST /api/change-password (para cambiar contraseña)
 * - POST /api/logout (para cerrar sesión)
 * - GET /api/verify (para verificar token)
 */
export const requirePasswordChange = (req, res, next) => {
  // Solo aplica a usuarios autenticados
  if (!req.user) {
    return next();
  }

  // Solo aplica a empleados y consultores (no admin)
  if (req.user.role === "admin") {
    return next();
  }

  // Verificar si necesita cambiar contraseña
  // defaultPasswordSet = false significa que tiene contraseña por defecto
  if (req.user.defaultPasswordSet === false) {
    // Rutas permitidas sin cambio de contraseña
    const allowedPaths = [
      "/api/profile",
      "/api/change-password",
      "/api/logout",
      "/api/verify",
    ];

    // Verificar si la ruta actual está permitida
    const isAllowed = allowedPaths.some((path) => req.path.startsWith(path));

    if (!isAllowed) {
      return res.status(423).json({
        message: "Debe cambiar su contraseña antes de continuar",
        needsPasswordChange: true,
        allowedEndpoints: allowedPaths,
      });
    }
  }

  next();
};

/**
 * Middleware que solo permite acceso si el usuario NECESITA cambiar contraseña
 * Útil para proteger el endpoint de cambio de contraseña
 */
export const allowOnlyIfNeedsPasswordChange = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "No autenticado" });
  }

  // Si ya cambió la contraseña, no puede usar este endpoint
  if (req.user.defaultPasswordSet === true) {
    return res.status(400).json({
      message: "Ya ha cambiado su contraseña. Use el endpoint de cambio de contraseña normal.",
    });
  }

  next();
};

