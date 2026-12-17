import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSignOutAlt } from "@fortawesome/free-solid-svg-icons";
import LogoAzul from "../Imagenes/LogoAzul.png"

function Navbar() {
  const { isAuthenticated, logout, user } = useAuth();

  // Define los enlaces disponibles según rol
  const linksByRole = {
    admin: [
      { to: "/VerRegister", label: "Usuarios" },
      { to: "/companiesPage", label: "Empresas" },
      { to: "/people", label: "Registro" },
      { to: "/tests", label: "Pruebas" },
      { to: "/PowerBi", label: "Gráficos" },
    ],
    empleado: [
      { to: "/people", label: "Registro" },
      { to: "/tests", label: "Pruebas" },
    ],
    consultorEmpresa: [
      { to: "/people", label: "Registro" },
      { to: "/tests", label: "Pruebas" },
    ],
  };

  // Obtiene los enlaces del rol actual, o vacíos si no autenticado
  const roleLinks = isAuthenticated ? linksByRole[user.role] || [] : [];

  return (
    <nav className="bg-ester text-white flex flex-col">
      {/* Menú principal */}
      <div className="flex justify-between items-center py-4 px-6">
        <Link to={isAuthenticated ? "/home" : "/"}>
          <img
            src={LogoAzul}
            alt="LogoAzul"
            className="w-auto max-h-full h-20 md:h-24 object-cover cursor-pointer hover:opacity-90 transition-opacity"
          />
        </Link>
        {!isAuthenticated && (
          <ul className="flex gap-x-2 ml-auto">
            <li>
              <Link
                to="/login"
                className="px-4 py-2 rounded-sm hover:text-blueSena transition-colors"
              >
                Iniciar Sesión
              </Link>
            </li>
            <li>
              <Link
                to="/acceso"
                className="px-4 py-2 rounded-sm  hover:text-blueSena transition-colors"
              >
                Registro de Empleado
              </Link>
            </li>
          </ul>
        )}
      </div>

      {/* Menú secundario para usuarios autenticados */}
      {isAuthenticated && (
        <div className="flex justify-between items-center py-4 px-10 bg-ester">
          <ul className="flex gap-x-2 flex-grow items-center">
            {roleLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="px-4 py-2 rounded-lg hover:text-blueSena transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <ul className="flex gap-x-4 items-center ml-auto">
            <li className="text-sm">
              Bienvenido <span className="font-bold">{user.username}</span>
            </li>
            <li>
              <button
                onClick={() => logout()}
                className="p-2 rounded-sm flex items-center justify-center hover:bg-ester focus:outline-none transition-colors"
                aria-label="Cerrar sesión"
                title="Cerrar sesión"
              >
                <FontAwesomeIcon
                  icon={faSignOutAlt}
                  className="h-5 w-5 md:h-6 md:w-6 text-white"
                />
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
