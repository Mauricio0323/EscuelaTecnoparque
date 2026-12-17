// PeopleIndex.jsx

import { usePeoples } from "../context/PeopleContext";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import PropTypes from "prop-types";
import { useState } from "react";
//  Importamos el nuevo componente modal
import PeopleDetailModal from "./PeopleDetailModal";

// Importación de iconos de lucide-react
import {
  User as UserIcon,
  Calendar,
  Mail,
  Building,
  Hand,
  FileText,
  Home
} from "lucide-react";

function PeopleIndex({ people }) {
  const { deletePeople } = usePeoples();
  const { user } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const userRole = user?.role;

    const safeGet = (obj, path, defaultValue = "") =>
    path.split(".").reduce((acc, part) => acc && acc[part], obj) ??
    defaultValue;

  const dateToDisplay = people.createdAt
    ? new Date(people.createdAt)
        .toLocaleDateString("es-CO", {
          day: "2-digit",
          month: "numeric",
          year: "numeric",
        })
        .replace(/\//g, "/")
    : "N/A";

  return (
    <div className="bg-gray-800 max-w-full w-full rounded-lg overflow-hidden mb-6 shadow-xl">
      {/* 1. Header */}
      <div className="bg-gray-700 p-4 flex justify-between items-start text-white border-b-2 border-gray-600">
        <div className="flex items-center">
          {/* Ícono de Avatar */}
          <div className="w-10 h-10 bg-claroSena rounded-full flex items-center justify-center text-xl mr-3 p-1">
            <UserIcon className="text-white w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold">{people.names}</h2>
            <p className="text-sm bg-ester px-2 py-0.5 rounded-full inline-block mt-0.5 font-semibold text-white">
              {people.doctype}
            </p>
          </div>
        </div>

        {/* Fecha de Registro */}
        <div className="text-right">
          <div className="flex items-center justify-end text-lg font-bold text-white">
            <Calendar className="text-claroSena w-6 h-6" />
            <div className="ml-2 text-sm">
              <p className="text-gray-300 text-xs font-normal">
                Fecha de Registro
              </p>
              <span className="text-base font-bold">{dateToDisplay}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Body */}
      <div className="bg-blueSena p-6 text-white grid grid-cols-2 gap-y-4">
        {/* Número de Documento */}
        <div className="flex items-center col-span-1">
          <FileText className="text-claroSena w-5 h-5 mr-3" />
          <div>
            <p className="text-sm text-gray-300">Número de Documento</p>
            <p className="font-semibold">{people.docnumber || "N/A"}</p>
          </div>
        </div>

       {/* Empresa */}
        <div className="flex items-start gap-3">
          <Building className="w-5 h-5 text-claroSena" />
          <div>
            <p className="text-gray-300 text-xs">Empresa</p>
            <p className="text-white font-medium text-sm">
             {safeGet(people, "company.name", "N/A")}
            </p>
          </div>
        </div>
         {/* Correo Electrónico */}
        <div className="flex items-center col-span-1">
          <Mail className="text-claroSena w-5 h-5 mr-3" />
          <div>
            <p className="text-sm text-gray-300">Correo Electrónico</p>
            <p className="font-semibold">{people.email || "N/A"}</p>
          </div>
        </div>

        {/* Sede */}
        <div className="flex items-start gap-3">
          <Home className="w-5 h-5 text-claroSena" />
          <div>
            <p className="text-gray-300 text-xs">Sede</p>
            <p className="text-white font-medium text-sm">
              {safeGet(people, "company.headquarters", "N/A")}
            </p>
          </div>
        </div>

        {/*Género */}
        <div className="flex items-center col-span-1">
          <UserIcon className="text-claroSena w-5 h-5 mr-3" />
          <div>
            <p className="text-sm text-gray-300">Género</p>
            <p className="font-semibold">{people.sex || "N/A"}</p>
          </div>
        </div>

        {/* Mano Dominante */}
        <div className="flex items-center col-span-1">
          <Hand className="text-claroSena w-5 h-5 mr-3" />
          <div>
            <p className="text-sm text-gray-300">Mano Dominante</p>
            <p className="font-semibold">{people.dominanthand || "N/A"}</p>
          </div>
        </div>
      </div>

      {/* 3. Footer */}
      <div className="bg-gray-700 p-4 flex justify-end gap-2">
        {/* Ver Detalle */}
        <button
          onClick={() => setShowModal(true)}
          className="bg-purpleSena hover:bg-purple-800 text-white px-4 py-2 rounded-md font-medium"
        >
          Ver Detalle
        </button>

        {/* Editar */}
        <Link
          to={`/people/${people._id}`}
          className="bg-claroSena hover:bg-cyan-600 text-white px-4 py-2 rounded-md font-medium"
        >
          Editar
        </Link>

        {/* Eliminar */}
        {userRole === "admin" && (
          <button
            onClick={() => {
              if (
                window.confirm(
                  "¿Estás seguro de que deseas eliminar este registro?"
                )
              ) {
                deletePeople(people._id);
              }
            }}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md font-medium"
          >
            Eliminar
          </button>
        )}
      </div>

      {/* Renderizar el Modal importado */}
      {showModal && (
        <PeopleDetailModal
          people={people}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}

PeopleIndex.propTypes = {
  people: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    names: PropTypes.string.isRequired,
    doctype: PropTypes.string,
    docnumber: PropTypes.string,
    birthdate: PropTypes.string,
    sex: PropTypes.string,
    phone: PropTypes.string,
    email: PropTypes.string,
    company: PropTypes.shape({
      _id: PropTypes.string,
      name: PropTypes.string,
      headquarters: PropTypes.string,
    }),
    companytime: PropTypes.string,
    academiclevel: PropTypes.string,
    graduationdate: PropTypes.string,
    dominanthand: PropTypes.string,
    address: PropTypes.string,
    neighborhood: PropTypes.string,
    municipality: PropTypes.string,
    createdAt: PropTypes.string,
  }).isRequired,
};

export default PeopleIndex;
