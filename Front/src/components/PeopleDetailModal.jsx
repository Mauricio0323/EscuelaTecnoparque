// PeopleDetailModal.jsx

import PropTypes from "prop-types";
import {
  X,
  Building,
  Mail,
  FileText,
  Calendar,
  Hand,
  MapPin,
  Briefcase,
  User,
  Phone,
} from "lucide-react";

const PeopleDetailModal = ({ people, onClose }) => {
  if (!people) return null;

  const companyInfo = people.company
    ? `${people.company.name} - ${people.company.headquarters || "-"}`
    : "Sin empresa asignada";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
      <div className="bg-blueSena p-6 rounded-lg shadow-2xl max-w-3xl w-full text-white transform transition-all duration-300 scale-100">
        {/* Header del Modal */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">
            Detalles de {people.names}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-100 hover:text-red-400 transition-colors"
            aria-label="Cerrar modal"
          >
            <X className="w-7 h-7" />
          </button>
        </div>

        {/* Cuerpo del Modal con scroll */}
        <div className="max-h-[70vh] overflow-y-auto pr-2">
          {/* SECCIÓN: INFORMACIÓN PERSONAL */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-claroSena mb-4 uppercase tracking-wide">
              Información Personal
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {/* Tipo de Documento */}
              <div className="bg-gradient-to-r from-gray-700 to-gray-600 p-4 rounded-lg">
                <div className="flex items-center text-sm text-gray-300 mb-2">
                  <FileText className="w-4 h-4 mr-2 text-claroSena" />
                  Tipo de Documento
                </div>
                <div className="text-base font-semibold text-white">
                  {people.doctype || "-"}
                </div>
              </div>

              {/* Número de Documento */}
              <div className="bg-gradient-to-r from-gray-700 to-gray-600 p-4 rounded-lg">
                <div className="flex items-center text-sm text-gray-300 mb-2">
                  <FileText className="w-4 h-4 mr-2 text-claroSena" />
                  Número de Documento
                </div>
                <div className="text-base font-semibold text-white">
                  {people.docnumber || "-"}
                </div>
              </div>

              {/* Fecha Nacimiento */}
              <div className="bg-gradient-to-r from-gray-700 to-gray-600 p-4 rounded-lg">
                <div className="flex items-center text-sm text-gray-300 mb-2">
                  <Calendar className="w-4 h-4 mr-2 text-claroSena" />
                  Fecha Nacimiento
                </div>
                <div className="text-base font-semibold text-white">
                  {people.birthdate || "-"}
                </div>
              </div>

              {/* Género */}
              <div className="bg-gradient-to-r from-gray-700 to-gray-600 p-4 rounded-lg">
                <div className="flex items-center text-sm text-gray-300 mb-2">
                  <User className="w-4 h-4 mr-2 text-claroSena" />
                  Género
                </div>
                <div className="text-base font-semibold text-white">
                  {people.sex || "-"}
                </div>
              </div>
            </div>
          </div>

          {/* SECCIÓN: INFORMACIÓN DE CONTACTO */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-claroSena mb-4 uppercase tracking-wide">
              Información de Contacto
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {/* Número Celular */}
              <div className="bg-gradient-to-r from-gray-700 to-gray-600 p-4 rounded-lg">
                <div className="flex items-center text-sm text-gray-300 mb-2">
                  <Phone className="w-4 h-4 mr-2 text-claroSena" />
                  Número Celular
                </div>
                <div className="text-base font-semibold text-white">
                  {people.phone || "-"}
                </div>
              </div>

              {/* Correo */}
              <div className="bg-gradient-to-r from-gray-700 to-gray-600 p-4 rounded-lg">
                <div className="flex items-center text-sm text-gray-300 mb-2">
                  <Mail className="w-4 h-4 mr-2 text-claroSena" />
                  Correo
                </div>
                <div className="text-base font-semibold text-white">
                  {people.email || "-"}
                </div>
              </div>
            </div>
          </div>

          {/* SECCIÓN: INFORMACIÓN ACADÉMICA Y LABORAL */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-claroSena mb-4 uppercase tracking-wide">
              Información Académica y Laboral
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {/* Tiempo en Compañía */}
              <div className="bg-gradient-to-r from-gray-700 to-gray-600 p-4 rounded-lg">
                <div className="flex items-center text-sm text-gray-300 mb-2">
                  <Briefcase className="w-4 h-4 mr-2 text-claroSena" />
                  Tiempo en Compañía
                </div>
                <div className="text-base font-semibold text-white">
                  {people.companytime || "-"}
                </div>
              </div>

              {/* Nivel Educativo */}
              <div className="bg-gradient-to-r from-gray-700 to-gray-600 p-4 rounded-lg">
                <div className="flex items-center text-sm text-gray-300 mb-2">
                  <FileText className="w-4 h-4 mr-2 text-claroSena" />
                  Nivel Educativo
                </div>
                <div className="text-base font-semibold text-white">
                  {people.academiclevel || "-"}
                </div>
              </div>

              {/* Fecha Finalización */}
              <div className="bg-gradient-to-r from-gray-700 to-gray-600 p-4 rounded-lg">
                <div className="flex items-center text-sm text-gray-300 mb-2">
                  <Calendar className="w-4 h-4 mr-2 text-claroSena" />
                  Fecha Finalización
                </div>
                <div className="text-base font-semibold text-white">
                  {people.graduationdate || "-"}
                </div>
              </div>

              {/* Mano Dominante */}
              <div className="bg-gradient-to-r from-gray-700 to-gray-600 p-4 rounded-lg">
                <div className="flex items-center text-sm text-gray-300 mb-2">
                  <Hand className="w-4 h-4 mr-2 text-claroSena" />
                  Mano Dominante
                </div>
                <div className="text-base font-semibold text-white">
                  {people.dominanthand || "-"}
                </div>
              </div>
            </div>
          </div>

          {/* SECCIÓN: INFORMACIÓN DE UBICACIÓN */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-claroSena mb-4 uppercase tracking-wide">
              Información de Ubicación
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {/* Dirección */}
              <div className="bg-gradient-to-r from-gray-700 to-gray-600 p-4 rounded-lg col-span-2">
                <div className="flex items-center text-sm text-gray-300 mb-2">
                  <MapPin className="w-4 h-4 mr-2 text-claroSena" />
                  Dirección
                </div>
                <div className="text-base font-semibold text-white">
                  {people.address || "-"}
                </div>
              </div>

              {/* Barrio */}
              <div className="bg-gradient-to-r from-gray-700 to-gray-600 p-4 rounded-lg">
                <div className="flex items-center text-sm text-gray-300 mb-2">
                  <MapPin className="w-4 h-4 mr-2 text-claroSena" />
                  Barrio
                </div>
                <div className="text-base font-semibold text-white">
                  {people.neighborhood || "-"}
                </div>
              </div>

              {/* Municipio */}
              <div className="bg-gradient-to-r from-gray-700 to-gray-600 p-4 rounded-lg">
                <div className="flex items-center text-sm text-gray-300 mb-2">
                  <MapPin className="w-4 h-4 mr-2 text-claroSena" />
                  Municipio
                </div>
                <div className="text-base font-semibold text-white">
                  {people.municipality || "-"}
                </div>
              </div>
            </div>
          </div>

          {/* SECCIÓN: INFORMACIÓN DE EMPRESA */}
          <div className="mb-4">
            <h3 className="text-lg font-bold text-claroSena mb-4 uppercase tracking-wide">
              Información de Empresa
            </h3>
            <div className="bg-gradient-to-r from-gray-700 to-gray-600 p-4 rounded-lg">
              <div className="flex items-center text-sm text-gray-300 mb-2">
                <Building className="w-4 h-4 mr-2 text-claroSena" />
                Compañía / Sede
              </div>
              <div className="text-base font-semibold text-white">
                {companyInfo}
              </div>
            </div>
          </div>
        </div>

        {/* Footer del Modal */}
        <div className="flex justify-end mt-6 pt-4 border-t border-gray-600">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-md font-semibold transition-colors"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};

PeopleDetailModal.propTypes = {
  people: PropTypes.object.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default PeopleDetailModal;
