import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import { User, Mail, Calendar, Building, Shield, Trash2,Home } from "lucide-react";

function IndexRegister({ registerData }) {
  const { deleteRegister } = useAuth();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const safeGet = (obj, path, defaultValue = "") =>
    path.split(".").reduce((acc, part) => acc && acc[part], obj) ??
    defaultValue;
  // Validación de seguridad
  if (!registerData) {
    return (
      <div className="bg-gradient-to-br from-[#003355] to-[#004466] rounded-xl shadow-lg p-6">
        <p className="text-white text-center">
          Cargando información del usuario...
        </p>
      </div>
    );
  }

  // Función para obtener el color del rol
  const getRoleColor = (role) => {
    const colors = {
      admin: "bg-ester",
      consultorEmpresa: "bg-yellowSena",
      empleado: "bg-purpleSena",
    };
    return colors[role] || "bg-gray-500";
  };

  // Función para obtener el nombre en español del rol
  const getRoleName = (role) => {
    const names = {
      admin: "Administrador",
      consultorEmpresa: "Consultor de Empresa",
      empleado: "Empleado",
    };
    return names[role] || role;
  };

  const handleDeleteClick = () => {
    setShowConfirmModal(true);
  };

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteRegister(registerData._id);
      setShowConfirmModal(false);
    } catch (error) {
      console.error("Error al eliminar:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    setShowConfirmModal(false);
  };

  return (
    <>
      <div className="bg-blueSena rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gray-700 p-6 flex items-center justify-between border-b-2 border-gray-600">
          <div className="flex items-center gap-4">
            <div className="bg-claroSena p-3 rounded-lg">
              <User className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">
                {registerData.username}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <span
                  className={`${getRoleColor(
                    registerData.role
                  )} text-white text-xs font-semibold px-3 py-1 rounded-full`}
                >
                  {getRoleName(registerData.role)}
                </span>
              </div>
            </div>
          </div>
          {/* Fecha de Registro */}
          <div className="flex items-start gap-3">
            <div className="bg-claroSena bg-opacity-20 p-2 rounded-lg">
              <Calendar className="w-5 h-5 text-claroSena" />
            </div>
            <div>
              <p className="text-gray-300 text-sm">Fecha de Registro</p>
              <p className="text-white font-medium">
                {new Date(registerData.createdAt).toLocaleDateString("es-ES", {
                  year: "numeric",
                  month: "numeric",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Email */}
          <div className="flex items-start gap-3">
            <div className="bg-claroSena bg-opacity-20 p-2 rounded-lg">
              <Mail className="w-5 h-5 text-claroSena" />
            </div>
            <div>
              <p className="text-gray-300 text-sm">Correo Electrónico</p>
              <p className="text-white font-medium">{registerData.email}</p>
            </div>
          </div>

          {/* Empresa */}
        <div className="flex items-start gap-3">
          <div className="bg-claroSena bg-opacity-20 p-2 rounded-lg">
          <Building className="w-5 h-5 text-claroSena" />
          </div>
          <div>
            <p className="text-gray-300 text-xs">Empresa</p>
            <p className="text-white font-medium text-sm">
              {safeGet(registerData, "companyRef.name", "N/A")}
            </p>
          </div>
        </div>

        {/* Sede */}
        <div className="flex items-start gap-3">
         <div className="bg-claroSena bg-opacity-20 p-2 rounded-lg">
          <Home className="w-5 h-5 text-claroSena" />
          </div>
          <div>
            <p className="text-gray-300 text-xs">Sede</p>
            <p className="text-white font-medium text-sm">
              {safeGet(registerData, "companyRef.headquarters", "N/A")}
            </p>
        </div>
        </div>

          {/* Rol */}
          <div className="flex items-start gap-3 md:col-span-2">
            <div className="bg-claroSena bg-opacity-20 p-2 rounded-lg">
              <Shield className="w-5 h-5 text-claroSena" />
            </div>
            <div>
              <p className="text-gray-300 text-sm">Rol y Permisos</p>
              <p className="text-white font-medium">
                {getRoleName(registerData.role)}
              </p>
            </div>
          </div>
        </div>

        {/* Footer con acciones */}
        <div className="bg-gray-700 p-4 flex justify-end items-center gap-3">
          <button
            onClick={handleDeleteClick}
            className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg transition-colors flex items-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            Eliminar
          </button>
          <Link
            to={`/registers/${registerData._id}`}
            className="bg-claroSena hover:bg-claroSena text-white py-2 px-6 rounded-lg font-medium transition-colors"
          >
            Editar
          </Link>
        </div>
      </div>

      {/* Modal de Confirmación */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              ¿Confirmar eliminación?
            </h2>
            <p className="text-gray-600 mb-2">
              ¿Estás seguro de que deseas eliminar al usuario{" "}
              <span className="font-semibold text-gray-800">
                &quot;{registerData.username}&quot;
              </span>
              ?
            </p>
            <p className="text-sm text-gray-500 mb-4">
              Esta acción no se puede deshacer.
            </p>

            {/* Información del usuario */}
            <div className="bg-gray-50 p-3 rounded-md mb-4 text-sm">
              <p className="text-gray-600">
                <span className="font-semibold">Email:</span>{" "}
                {registerData.email}
              </p>
              <p className="text-gray-600">
                <span className="font-semibold">Rol:</span>{" "}
                {getRoleName(registerData.role)}
              </p>
              {registerData.companyRef && (
                <p className="text-gray-600">
                  <span className="font-semibold">Empresa:</span>{" "}
                  {registerData.companyRef.name}
                </p>
              )}
            </div>

            <div className="flex gap-3 justify-end">
              <button
                onClick={handleCancelDelete}
                disabled={isDeleting}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmDelete}
                disabled={isDeleting}
                className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isDeleting ? "Eliminando..." : "Eliminar"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// Validación de props
IndexRegister.propTypes = {
  registerData: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    username: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    createdAt: PropTypes.string.isRequired,
    companyRef: PropTypes.shape({
      name: PropTypes.string,
      headquarters: PropTypes.string,
    }),
  }).isRequired,
};

export default IndexRegister;
