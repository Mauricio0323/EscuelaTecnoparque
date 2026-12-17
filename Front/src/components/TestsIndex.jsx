import { format } from "date-fns";
import { useTests } from "../context/TestsContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";

// Importamos funciones de normalización
import {
  getMinnesotaScale,
  getPurdueScale,
  getStarsScale,
  getWireGameScale,
  getFingersScale,
  getReactionScale,
  getLumosityScale,
  getVisualAcuityCategory,
} from '../utils/normalization.js';

function TestsIndex({ test }) {
  const { deleteTests } = useTests();
  const { isAdmin, isConsultant, isEmployee } = useAuth();

  const safeGet = (obj, path, defaultValue = "") =>
    path.split(".").reduce((acc, part) => acc && acc[part], obj) ??
    defaultValue;

  return (
    <tr className="border-b border-gray-600">
      {/* 1. Campos Generales */}
      <td className="p-2 text-center">
        {test.date ? format(new Date(test.date), "dd/MM/yyyy") : ""}
      </td>
      <td className="p-2 text-center">{safeGet(test, "docnumber")}</td>
      <td className="p-2 text-center">{safeGet(test, "names")}</td>
      <td className="p-2 text-center">{safeGet(test, "company.name")}</td>
      <td className="p-2 text-center">{safeGet(test, "dominanthand")}</td>

      {/* 2. Minnesota */}
      <td className="p-2 text-center">
        {safeGet(test, "minnesota.placement.attempt1")}
      </td>
      <td className="p-2 text-center">
        {safeGet(test, "minnesota.placement.attempt2")}
      </td>
      <td className="p-2 text-center">
        {safeGet(test, "minnesota.placement.total")}
      </td>
      <td className="p-2 text-center">
        {getMinnesotaScale(
          safeGet(test, "minnesota.placement.total"),
          "placement"
        )}
      </td>

      <td className="p-2 text-center">
        {safeGet(test, "minnesota.rotation.attempt1")}
      </td>
      <td className="p-2 text-center">
        {safeGet(test, "minnesota.rotation.attempt2")}
      </td>
      <td className="p-2 text-center">
        {safeGet(test, "minnesota.rotation.total")}
      </td>
      <td className="p-2 text-center">
        {getMinnesotaScale(
          safeGet(test, "minnesota.rotation.total"),
          "rotation"
        )}
      </td>

      <td className="p-2 text-center">
        {safeGet(test, "minnesota.displacement.attempt1")}
      </td>
      <td className="p-2 text-center">
        {safeGet(test, "minnesota.displacement.attempt2")}
      </td>
      <td className="p-2 text-center">
        {safeGet(test, "minnesota.displacement.total")}
      </td>
      <td className="p-2 text-center">
        {getMinnesotaScale(
          safeGet(test, "minnesota.displacement.total"),
          "displacement"
        )}
      </td>

      {/* 3. Purdue */}
      <td className="p-2 text-center">
        {safeGet(test, "purdue.dominantHand.value")}
      </td>
      <td className="p-2 text-center">
        {getPurdueScale(
          safeGet(test, "purdue.dominantHand.value"),
          "dominantHand"
        )}
      </td>

      <td className="p-2 text-center">
        {safeGet(test, "purdue.nonDominantHand.value")}
      </td>
      <td className="p-2 text-center">
        {getPurdueScale(
          safeGet(test, "purdue.nonDominantHand.value"),
          "nonDominantHand"
        )}
      </td>

      <td className="p-2 text-center">
        {safeGet(test, "purdue.bothHands.value")}
      </td>
      <td className="p-2 text-center">
        {getPurdueScale(safeGet(test, "purdue.bothHands.value"), "bothHands")}
      </td>

      <td className="p-2 text-center">
        {safeGet(test, "purdue.assembly.value")}
      </td>
      <td className="p-2 text-center">
        {getPurdueScale(safeGet(test, "purdue.assembly.value"), "assembly")}
      </td>

      {/* 4. Estrellas */}
      <td className="p-2 text-center">{safeGet(test, "stars.time.value")}</td>
      <td className="p-2 text-center">
        {getStarsScale(safeGet(test, "stars.time.value"), "time")}
      </td>
      <td className="p-2 text-center">
        {safeGet(test, "stars.errorResults.value")}
      </td>
      <td className="p-2 text-center">
        {getStarsScale(
          safeGet(test, "stars.errorResults.value"),
          "errorResults"
        )}
      </td>

      {/* 5. Juego de Cables */}
      <td className="p-2 text-center">{safeGet(test, "wireGame.time")}</td>
      <td className="p-2 text-center">
        {safeGet(test, "wireGame.errorsCount")}
      </td>
      <td className="p-2 text-center">
        {getWireGameScale(
          safeGet(test, "wireGame.time"),
          safeGet(test, "wireGame.errorsCount")
        )}
      </td>

      {/* 6. Agudeza Visual */}
      <td className="p-2 text-center">{safeGet(test, "visualAcuity.value")}</td>
      <td className="p-2 text-center">
        {getVisualAcuityCategory(safeGet(test, "visualAcuity.value"))}
      </td>

      {/* 7. Ishihara */}
      <td className="p-2 text-center">
        {safeGet(test, "ishihara.normalVision")}
      </td>
      <td className="p-2 text-center">
        {safeGet(test, "ishihara.deuteranopia")}
      </td>
      <td className="p-2 text-center">
        {safeGet(test, "ishihara.protanopia")}
      </td>
      <td className="p-2 text-center">
        {safeGet(test, "ishihara.totalColorBlindness")}
      </td>
      <td className="p-2 text-center">
        {typeof safeGet(test, "ishihara.totalAverage") === "number"
          ? safeGet(test, "ishihara.totalAverage").toFixed(2)
          : ""}
      </td>

      {/* 8. Reacción Periférica */}
      <td className="p-2 text-center">{safeGet(test, "reaction.value")}</td>
      <td className="p-2 text-center">
        {getReactionScale(safeGet(test, "reaction.value"))}
      </td>

      {/* 9. Dedos */}
      <td className="p-2 text-center">{safeGet(test, "fingers.time")}</td>
      <td className="p-2 text-center">
        {getFingersScale(safeGet(test, "fingers.time"))}
      </td>

      {/* 10. Juicio de Actividad */}
      <td className="p-2 text-center">{safeGet(test, "activityJ.value")}</td>
      <td className="p-2 text-center">{safeGet(test, "activityJ.scale")}</td>

      {/* 11. Lumosity */}
      <td className="p-2 text-center">
        {safeGet(test, "lumosity.train.value")}
      </td>
      <td className="p-2 text-center">
        {getLumosityScale(safeGet(test, "lumosity.train.value"), "train")}
      </td>
      <td className="p-2 text-center">
        {safeGet(test, "lumosity.seaMemory.value")}
      </td>
      <td className="p-2 text-center">
        {getLumosityScale(
          safeGet(test, "lumosity.seaMemory.value"),
          "seaMemory"
        )}
      </td>
      <td className="p-2 text-center">
        {safeGet(test, "lumosity.birds.value")}
      </td>
      <td className="p-2 text-center">
        {getLumosityScale(safeGet(test, "lumosity.birds.value"), "birds")}
      </td>
      <td className="p-2 text-center">
        {typeof safeGet(test, "lumosity.totalAverage") === "number"
          ? safeGet(test, "lumosity.totalAverage").toFixed(2)
          : ""}
      </td>

      {/* Acciones */}
      <td className="p-2 text-center">
        {" "}
        <div className="flex justify-center items-center gap-2">
          {" "}
          {/* Solo Admin ve todos */}
          {isAdmin() && (
            <>
              <button
                onClick={() => {
                  if (
                    window.confirm(
                      "¿Estás seguro de que deseas eliminar este registro?"
                    )
                  ) {
                    deleteTests(test._id);
                  }
                }}
                className="bg-red-500 text-white px-2 py-1 rounded-md text-xs"
              >
                Eliminar
              </button>
              <Link
                to={`/tests/${test._id}`}
                className="bg-claroSena text-white px-2 py-1 rounded-md text-xs"
              >
                Editar
              </Link>
              <Link
                to={`/tests/${test._id}/detailEmpresa`}
                className="bg-blue-500 text-white px-2 py-1 rounded-md text-xs"
              >
                Empresa
              </Link>
              <Link
                to={`/tests/${test._id}/detailEmpleado`}
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-2 py-1 rounded-md text-xs"
              >
                Empleado
              </Link>
            </>
          )}
          {/* ConsultorEmpresa solo ve Empresa */}
          {isConsultant() && (
            <Link
              to={`/tests/${test._id}/detailEmpresa`}
              className="bg-blue-500 text-white px-2 py-1 rounded-md text-xs"
            >
              Empresa
            </Link>
          )}
          {/* Empleado solo ve Empleado */}
          {isEmployee() && (
            <Link
              to={`/tests/${test._id}/detailEmpleado`}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-2 py-1 rounded-md text-xs"
            >
              Empleado
            </Link>
          )}
        </div>
      </td>
    </tr>
  );
}

TestsIndex.propTypes = {
  test: PropTypes.object.isRequired,
};

export default TestsIndex;
