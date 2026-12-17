import PropTypes from "prop-types";
import { format } from "date-fns";

const DetailRow = ({ label, value }) => (
  <div className="flex justify-between items-center py-1 border-b border-gray-700 last:border-b-0">
    <span className="font-medium text-gray-300">{label}:</span>
    <span className="text-white font-semibold">{value || "-"}</span>
  </div>
);

DetailRow.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

const TestSection = ({ title, children }) => (
  <div className="bg-blueSena p-4 rounded-lg shadow-inner mb-4">
    <h4 className="text-lg font-bold text-white mb-3 border-b border-claroSena pb-1">
      {title}
    </h4>
    {children}
  </div>
);

TestSection.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

function TestDetailModal({ isOpen, test, closeModal }) {
  if (!isOpen || !test) return null;

  const safeGet = (path, defaultValue = "") =>
    path.split(".").reduce((acc, part) => acc && acc[part], test) ??
    defaultValue;

  return (
    <div
      className="fixed inset-0 z-50 bg-black bg-opacity-70 flex justify-center items-center p-4"
      onClick={closeModal}
    >
      <div
        className="bg-gradient-to-r from-gray-700 to-gray-600 rounded-xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Encabezado */}
        <div className="sticky top-0 bg-gray-700 p-4 border-b border-gray-500 flex justify-between items-center z-10">
          <h2 className="text-2xl font-extrabold text-white">
            Detalle de Test: {safeGet("names")}
          </h2>
          <button
            onClick={closeModal}
            className="text-white hover:text-red-500 text-3xl font-light"
            aria-label="Cerrar modal"
          >
            &times;
          </button>
        </div>

        {/* Cuerpo del Modal con Grid */}
        <div className="p-6 text-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* COLUMNA 1 */}
            <div className="space-y-4">
              {/* INFORMACIÓN GENERAL */}
              <TestSection title="Puntaje General">
                <DetailRow
                  label="Puntaje Global"
                  value={
                    safeGet("globalScore")
                      ? safeGet("globalScore").toFixed(2)
                      : "-"
                  }
                />
                <DetailRow
                  label="Mano Dominante"
                  value={safeGet("dominanthand")}
                />
                <DetailRow
                  label="Fecha de Evaluación"
                  value={
                    test.date
                      ? format(new Date(test.date), "dd/MM/yyyy")
                      : "N/A"
                  }
                />
              </TestSection>

              {/* MINNESOTA */}
              <TestSection title="Minnesota (Destreza)">
                <h5 className="font-bold text-gray-300 mt-2 mb-1">
                  Colocación:
                </h5>
                <DetailRow
                  label="Intento 1"
                  value={safeGet("minnesota.placement.attempt1")}
                />
                <DetailRow
                  label="Intento 2"
                  value={safeGet("minnesota.placement.attempt2")}
                />
                <DetailRow
                  label="Total"
                  value={safeGet("minnesota.placement.total")}
                />
                <DetailRow
                  label="Escala"
                  value={safeGet("minnesota.placement.scale")}
                />

                <h5 className="font-bold text-gray-300 mt-2 mb-1">Rotación:</h5>
                <DetailRow
                  label="Intento 1"
                  value={safeGet("minnesota.rotation.attempt1")}
                />
                <DetailRow
                  label="Intento 2"
                  value={safeGet("minnesota.rotation.attempt2")}
                />
                <DetailRow
                  label="Total"
                  value={safeGet("minnesota.rotation.total")}
                />
                <DetailRow
                  label="Escala"
                  value={safeGet("minnesota.rotation.scale")}
                />

                <h5 className="font-bold text-gray-300 mt-2 mb-1">
                  Desplazamiento:
                </h5>
                <DetailRow
                  label="Intento 1"
                  value={safeGet("minnesota.displacement.attempt1")}
                />
                <DetailRow
                  label="Intento 2"
                  value={safeGet("minnesota.displacement.attempt2")}
                />
                <DetailRow
                  label="Total"
                  value={safeGet("minnesota.displacement.total")}
                />
                <DetailRow
                  label="Escala"
                  value={safeGet("minnesota.displacement.scale")}
                />
              </TestSection>

              {/* LUMOSITY */}
              <TestSection title="Lumosity (Concentración)">
                <h5 className="font-bold text-gray-300 mt-2 mb-1">Pruebas:</h5>
                <DetailRow
                  label="Tren (Valor)"
                  value={safeGet("lumosity.train.value")}
                />
                <DetailRow
                  label="Escala Tren"
                  value={safeGet("lumosity.train.scale")}
                />
                <DetailRow
                  label="Memoria Mar (Valor)"
                  value={safeGet("lumosity.seaMemory.value")}
                />
                <DetailRow
                  label="Escala Memoria"
                  value={safeGet("lumosity.seaMemory.scale")}
                />
                <DetailRow
                  label="Pájaros (Valor)"
                  value={safeGet("lumosity.birds.value")}
                />
                <DetailRow
                  label="Escala Pájaros"
                  value={safeGet("lumosity.birds.scale")}
                />
              </TestSection>

              {/* DESTREZA DE DEDOS */}
              <TestSection title="Destreza de Dedos">
                <DetailRow label="Tiempo" value={safeGet("fingers.time")} />
                <DetailRow label="Escala" value={safeGet("fingers.scale")} />
              </TestSection>

              {/* VISIÓN */}
              <TestSection title="Evaluación Visual">
                <h5 className="font-bold text-gray-300 mt-2 mb-1">
                  Agudeza Visual:
                </h5>
                <DetailRow
                  label="Valor (Snellen)"
                  value={safeGet("visualAcuity.value")}
                />
                <DetailRow
                  label="Categoría"
                  value={safeGet("visualAcuity.category")}
                />
              </TestSection>
            </div>

            {/* COLUMNA 2 */}
            <div className="space-y-4">
              {/* PURDUE */}
              <TestSection title="Purdue (Coordinación Fina)">
                <DetailRow
                  label="Mano Dominante (Tiempo)"
                  value={safeGet("purdue.dominantHand.value")}
                />
                <DetailRow
                  label="Escala Dominante."
                  value={safeGet("purdue.dominantHand.scale")}
                />
                <DetailRow
                  label="Mano no Dominante (Tiempo)"
                  value={safeGet("purdue.nonDominantHand.value")}
                />
                <DetailRow
                  label="Escala no Dominante."
                  value={safeGet("purdue.nonDominantHand.scale")}
                />
                <DetailRow
                  label="Ambas Manos (Tiempo)"
                  value={safeGet("purdue.bothHands.value")}
                />
                <DetailRow
                  label="Escala Ambas"
                  value={safeGet("purdue.bothHands.scale")}
                />
                <DetailRow
                  label="Ensamblaje (Tiempo)"
                  value={safeGet("purdue.assembly.value")}
                />
                <DetailRow
                  label="Escala Ensamblaje"
                  value={safeGet("purdue.assembly.scale")}
                />
              </TestSection>

              {/* ESTRELLAS Y CABLES */}
              <TestSection title="Coordinación Visomotora">
                <h5 className="font-bold text-gray-300 mt-2 mb-1">
                  Estrellas:
                </h5>
                <DetailRow label="Tiempo" value={safeGet("stars.time.value")} />
                <DetailRow
                  label="Escala Tiempo"
                  value={safeGet("stars.time.scale")}
                />
                <DetailRow
                  label="Errores"
                  value={safeGet("stars.errorResults.value")}
                />
                <DetailRow
                  label="Escala Errores"
                  value={safeGet("stars.errorResults.scale")}
                />

                <h5 className="font-bold text-gray-300 mt-2 mb-1">
                  Juego de Cables:
                </h5>
                <DetailRow label="Tiempo" value={safeGet("wireGame.time")} />
                <DetailRow
                  label="Errores"
                  value={safeGet("wireGame.errorsCount")}
                />
                <DetailRow label="Escala" value={safeGet("wireGame.scale")} />
              </TestSection>

              {/* JUICIO DE ACTIVIDAD */}
              <TestSection title="Juicio de Actividad">
                <DetailRow label="Valor" value={safeGet("activityJ.value")} />
                <DetailRow label="Escala" value={safeGet("activityJ.scale")} />
              </TestSection>

              {/* REACCIÓN PERIFÉRICA */}
              <TestSection title="Reacción Periférica">
                <DetailRow
                  label="Intento 1"
                  value={safeGet("reaction.attempt1")}
                />
                <DetailRow
                  label="Intento 2"
                  value={safeGet("reaction.attempt2")}
                />
                <DetailRow label="Total" value={safeGet("reaction.total")} />
                <DetailRow label="Escala" value={safeGet("reaction.scale")} />
              </TestSection>

              {/* ISHIHARA */}
              <TestSection title="Pruebas de Visión de Color">
                <h5 className="font-bold text-gray-300 mt-2 mb-1">
                  Ishihara (Daltonismo):
                </h5>
                <DetailRow
                  label="% Visión Normal"
                  value={safeGet("ishihara.normalVision")}
                />
                <DetailRow
                  label="% Protanopia"
                  value={safeGet("ishihara.protanopia")}
                />
                <DetailRow
                  label="% Deuteranopia"
                  value={safeGet("ishihara.deuteranopia")}
                />
                <DetailRow
                  label="% Total Daltonismo"
                  value={safeGet("ishihara.totalColorBlindness")}
                />
              </TestSection>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

TestDetailModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  test: PropTypes.object,
  closeModal: PropTypes.func.isRequired,
};

export default TestDetailModal;
