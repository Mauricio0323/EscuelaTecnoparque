import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import {
  Building2,
  Hash,
  Mail,
  Phone,
  MapPin,
  Home,
  FileText,
} from "lucide-react";

function CompanyCard({ company }) {
  const companyId = company._id || company.id;

  return (
    <>
      <div className="bg-blueSena rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gray-700  p-6 flex items-center justify-between border-b-2 border-gray-600">
          <div className="flex items-center gap-4">
            <div className="bg-claroSena p-3 rounded-lg">
              <Building2 className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">{company.name}</h3>
              <div className="flex items-center gap-1.5 bg-ester px-3 py-1 rounded-full mt-1 max-w-fit">
                <Hash className="w-3.5 h-3.5 text-gray-100" />
                <span className="text-gray-100 text-sm font-medium">
                  {company.companyAccessCode}
                </span>
              </div>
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
              <p className="text-gray-300 text-sm">Email</p>
              <p className="text-white font-medium">{company.contactEmail}</p>
            </div>
          </div>

          {/* Teléfono */}
          <div className="flex items-start gap-3">
            <div className="bg-claroSena bg-opacity-20 p-2 rounded-lg">
              <Phone className="w-5 h-5 text-claroSena" />
            </div>
            <div>
              <p className="text-gray-300 text-sm">Teléfono</p>
              <p className="text-white font-medium">
                {company.contactPhone || "No especificado"}
              </p>
            </div>
          </div>

          {/* Dirección */}
          <div className="flex items-start gap-3">
            <div className="bg-claroSena bg-opacity-20 p-2 rounded-lg">
              <MapPin className="w-5 h-5 text-claroSena" />
            </div>
            <div>
              <p className="text-gray-300 text-sm">Dirección</p>
              <p className="text-white font-medium">
                {company.address || "No especificada"}
              </p>
            </div>
          </div>

          {/* Sede */}
          <div className="flex items-start gap-3">
            <div className="bg-claroSena bg-opacity-20 p-2 rounded-lg">
              <Home className="w-5 h-5 text-claroSena" />
            </div>
            <div>
              <p className="text-gray-300 text-sm">Sede</p>
              <p className="text-white font-medium">{company.headquarters}</p>
            </div>
          </div>

          {/* Descripción - ocupa todo el ancho */}
          {company.description && (
            <div className="flex items-start gap-3 md:col-span-2">
              <div className="bg-claroSena bg-opacity-20 p-2 rounded-lg">
                <FileText className="w-5 h-5 text-claroSena" />
              </div>
              <div>
                <p className="text-gray-300 text-sm">Descripción</p>
                <p className="text-white font-medium">{company.description}</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer con acciones */}
        <div className="bg-gray-700 p-4 flex justify-end">
          <Link
            to={`/companies/${companyId}/edit`}
            className="bg-claroSena hover:bg-claroSena text-white py-2 px-6 rounded-lg font-medium transition-colors"
          >
            Editar
          </Link>
        </div>
      </div>
    </>
  );
}

CompanyCard.propTypes = {
  company: PropTypes.shape({
    _id: PropTypes.string,
    id: PropTypes.string,
    name: PropTypes.string.isRequired,
    companyAccessCode: PropTypes.string,
    contactEmail: PropTypes.string,
    contactPhone: PropTypes.string,
    address: PropTypes.string,
    description: PropTypes.string,
    headquarters: PropTypes.string,
    adminRef: PropTypes.shape({
      _id: PropTypes.string,
      username: PropTypes.string,
      email: PropTypes.string,
    }),
  }).isRequired,
};

export default CompanyCard;
