import PropTypes from "prop-types";
import { format } from "date-fns";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTests } from "../context/TestsContext";
// Iconos
import {
  User,
  Hash,
  Building2,
  Home,
  Hand,
  Trophy,
  Calendar,
} from "lucide-react";

function TestCard({ test, openModal }) {
  const { isAdmin, isConsultant, isEmployee } = useAuth();
  const { deleteTests } = useTests();

  const safeGet = (path, defaultValue = "-") =>
    path.split(".").reduce((acc, part) => acc && acc[part], test) ??
    defaultValue;

  const score = safeGet("globalScore", 0);
  let scoreClass = "bg-gray-700 text-white";
  if (score >= 75) scoreClass = "bg-green-600 text-white";
  else if (score >= 50) scoreClass = "bg-yellowSena text-black";
  else if (score > 0) scoreClass = "bg-red-500 text-white";

  const handleDelete = (id) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este registro?")) {
      deleteTests(id);
    }
  };

  // Lógica robusta para asegurar valores numéricos (mantenida de la versión anterior)
  const getTopIndicators = () => {
    const indicators = [];
    const getNumericValue = (path) => {
      const val = safeGet(path, null);
      const num = parseFloat(val);
      return isNaN(num) ? 0 : num;
    };

    const minnesotaVal = getNumericValue("minnesota.totalAverage");
    const purdueVal = getNumericValue("purdue.totalAverage");
    const lumosityVal = getNumericValue("lumosity.totalAverage");
    const fingersVal = getNumericValue("fingers.normalized");
    const starTimeNormalized = getNumericValue("stars.time.normalized");
    const starErrorsNormalized = getNumericValue(
      "stars.errorResults.normalized"
    );
    const reactionVal = getNumericValue("reaction.normalized");

    const wireGameVal = getNumericValue("wireGame.normalized");
    const ishiharaVal = getNumericValue("ishihara.totalAverage");
    const activityJVal = getNumericValue("activityJ.normalized");

    const visualAcuityRanges = {
      "20/200": 1,
      "20/100": 2,
      "20/70": 3,
      "20/50": 4,
      "20/40": 5,
      "20/30": 6,
      "20/25": 7,
      "20/20": 8,
      "20/15": 9,
      "20/12": 10,
      "20/10": 11,
    };
    const visualAcuityValue = safeGet("visualAcuity.value", null);
    let visualAcuityVal = 0;
    if (visualAcuityValue && visualAcuityRanges[visualAcuityValue]) {
      const rawValue = visualAcuityRanges[visualAcuityValue];
      visualAcuityVal = ((rawValue - 1) / (11 - 1)) * 100;
    }

    if (minnesotaVal > 0)
      indicators.push({ label: "Minnesota", value: minnesotaVal });
    if (purdueVal > 0) indicators.push({ label: "Purdue", value: purdueVal });
    if (lumosityVal > 0)
      indicators.push({ label: "Lumosity", value: lumosityVal });
    if (fingersVal > 0) indicators.push({ label: "Dedos", value: fingersVal });
    if (reactionVal > 0)
      indicators.push({ label: "Reacción", value: reactionVal });
    if (wireGameVal > 0)
      indicators.push({ label: "Wire Game", value: wireGameVal });
    if (ishiharaVal > 0)
      indicators.push({ label: "Ishihara", value: ishiharaVal });
    if (activityJVal > 0)
      indicators.push({ label: "Activity J", value: activityJVal });
    if (visualAcuityVal > 0)
      indicators.push({ label: "Agudeza Visual", value: visualAcuityVal });

    if (starTimeNormalized > 0 && starErrorsNormalized > 0) {
      const avg = (starTimeNormalized + starErrorsNormalized) / 2;
      indicators.push({ label: "Estrellas", value: avg });
    }

    indicators.sort((a, b) => b.value - a.value);

    const finalIndicators = indicators.slice(0, 3).map((ind) => ({
      ...ind,
      value: ind.value.toFixed(2),
    }));

    return finalIndicators;
  };

  const topIndicators = getTopIndicators();

  return (
    <div className="bg-blueSena rounded-xl shadow-lg overflow-hidden">
      <div className="bg-gray-700 p-4 flex justify-between items-start text-white border-b-2 border-gray-600">
        <div className="flex items-center gap-3">
          <div className="bg-claroSena p-2 rounded-md">
            <User className="w-6 h-6 text-white" />
          </div>
          {/* Nombre y Documento */}
          <div>
            <h3 className="text-xl font-bold text-white leading-tight">
              {safeGet("names")}
            </h3>
            <div className="flex items-center gap-1.5 bg-ester px-3 py-1 rounded-full  mt-1 max-w-fit">
              <Hash className="w-3.5 h-3.5 text-gray-100" />
              <span className="text-gray-100 text-sm font-medium">
                {safeGet("docnumber")}
              </span>
            </div>
          </div>
        </div>
        {/* Fecha de la Prueba */}
        <div className="flex items-start gap-3">
          <div className="bg-claroSena bg-opacity-20 p-2 rounded-lg">
            <Calendar className="w-5 h-5 text-claroSena" />
          </div>
          <div>
            <p className="text-gray-300 text-sm">Fecha de Aplicación</p>
            <p className="text-white font-medium">
              {test.date ? format(new Date(test.date), "dd/MM/yyyy") : "N/A"}
            </p>
          </div>
        </div>
      </div>

      {/* CONTENT - Información general apilada */}
      <div className="p-5 space-y-3">
        {/* Mano dominante */}
        <div className="flex items-start gap-3">
          <Hand className="w-5 h-5 text-claroSena" />
          <div>
            <p className="text-gray-300 text-xs">Mano dominante</p>
            <p className="text-white font-medium text-sm">
              {safeGet("dominanthand")}
            </p>
          </div>
        </div>

        {/* Empresa */}
        <div className="flex items-start gap-3">
          <Building2 className="w-5 h-5 text-claroSena" />
          <div>
            <p className="text-gray-300 text-xs">Empresa</p>
            <p className="text-white font-medium text-sm">
              {safeGet("company.name", "N/A")}
            </p>
          </div>
        </div>

        {/* Sede */}
        <div className="flex items-start gap-3">
          <Home className="w-5 h-5 text-claroSena" />
          <div>
            <p className="text-gray-300 text-xs">Sede</p>
            <p className="text-white font-medium text-sm">
              {safeGet("company.headquarters", "N/A")}
            </p>
          </div>
        </div>

        {/* INDICADORES DE DESEMPEÑO */}
        <div className="mt-4 border-t border-gray-700 pt-3">
          <h3 className="w-full text-xs font-bold uppercase tracking-wide text-white mb-2">
            Indicadores de desempeño
          </h3>

          <div className="flex flex-wrap gap-2 items-center">
            {/* Puntaje Global con Icono de Trofeo */}
            <span
              className={`px-3 py-1 text-sm font-semibold rounded-full flex items-center gap-1 ${scoreClass}`}
            >
              <Trophy className="w-4 h-4" />
              Global: {score.toFixed(2)}
            </span>
            {/* Top 3 Indicadores */}
            {topIndicators.map((ind, i) => (
              <span
                key={i}
                className="px-3 py-1 text-sm rounded-full bg-claroSena text-gray-900 border"
              >
                {ind.label}: {ind.value}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* FOOTER con acciones */}
      <div className="bg-gray-700 p-4 flex justify-end flex-wrap gap-2">
        <button
          onClick={() => openModal(test)}
          className="bg-purpleSena hover:bg-purple-800 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
        >
          Ver Detalle
        </button>

        {/* Restricciones de Rol */}
        {(isAdmin() || isConsultant()) && (
          <Link
            to={`/tests/${test._id}/detailEmpresa`}
            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
          >
            Empresa
          </Link>
        )}

        {(isAdmin() || isEmployee()) && (
          <Link
            to={`/tests/${test._id}/detailEmpleado`}
            className="bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
          >
            Empleado
          </Link>
        )}

        {isAdmin() && (
          <>
            <Link
              to={`/tests/${test._id}`}
              className="bg-claroSena hover:bg-blue-400 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
            >
              Editar
            </Link>
            <button
              onClick={() => handleDelete(test._id)}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
            >
              Eliminar
            </button>
          </>
        )}
      </div>
    </div>
  );
}

TestCard.propTypes = {
  test: PropTypes.object.isRequired,
  openModal: PropTypes.func.isRequired,
};

export default TestCard;
