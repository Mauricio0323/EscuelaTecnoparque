import { useParams } from "react-router-dom";
import { useTests } from "../../context/TestsContext";
import { useEffect, useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { format } from "date-fns";
import ProfessionRecommendation from "../../components/ProfessionRecommendation";
import LogoVerde from "../../Imagenes/LogoVerde.png";

function TestEmpresa() {
  const { id } = useParams();
  const { getTest } = useTests();
  const [test, setTest] = useState(null);

  useEffect(() => {
    const fetchTest = async () => {
      const data = await getTest(id);
      setTest(data);
    };
    fetchTest();
  }, [id, getTest]);

  const generatePDF = async () => {
    const doc = new jsPDF();
    const element = document.getElementById("test-detail");
    const button = document.getElementById("pdf-button");

    button.style.display = "none";

    await new Promise((resolve) => setTimeout(resolve, 100));
    const canvas = await html2canvas(element, { useCORS: true, scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    const imgWidth = 210;
    const pageHeight = 300;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;

    let position = 0;

    doc.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      doc.addPage();
      doc.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    const fileName = `test-detail-${test.names}.pdf`;
    doc.save(fileName);

    button.style.display = "block";
  };

  if (!test) return <div>Loading...</div>;

  const formattedDate = format(new Date(test.date), "dd/MM/yyyy");

  return (
    <div className="flex items-center justify-center my-2 px-4">
      <div id="test-detail" className="max-w-4xl w-full p-6 md:p-10 rounded-md">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
          {/* LOGO centered */}
          <div className="col-span-1 flex justify-center">
            <img
              src={LogoVerde}
              alt="LogoVerde"
              className="w-32 h-auto mb-4"
            />
          </div>
          {/* RESULTADO DE LA PRUEBA centered */}
          <div className="col-span-2">
            <h1 className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Resultado de la Prueba</strong>
            </h1>
          </div>
          {/* FECHA DE LA PRUEBA centered */}
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Fecha de la prueba:</strong> {formattedDate}
            </p>
          </div>
          <hr className="col-span-4 my-4" />
          <h1 className="col-span-4 text-center text-xl font-bold text-black">
            INFORMACION DEL USUARIO
          </h1>
          {/* USER INFO centered */}
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Nombre:</strong> {test.names}
            </p>
          </div>
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Documento:</strong> {test.docnumber}
            </p>
          </div>
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Compañía:</strong>{" "}
              {test.company
                ? typeof test.company === "string"
                  ? test.company
                  : `${test.company.name || ""} - ${test.company.headquarters || ""
                  }`
                : "Sin empresa"}
            </p>
          </div>
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Mano Dominante:</strong> {test.dominanthand}
            </p>
          </div>
          <hr className="col-span-4 my-4" />
          <h1 className="col-span-4 text-center text-xl font-bold text-black">
            MINNESOTA
          </h1>
          {/* MINNESOTA SUBHEADERS centered */}
          <h2 className="col-span-4 text-lg font-semibold text-black text-center">
            COLOCACION
          </h2>
          {/* MINNESOTA PLACEMENT centered */}
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Intento 1:</strong>{" "}
              {test.minnesota?.placement?.attempt1 || "N/A"}
            </p>
          </div>
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Intento 2:</strong>{" "}
              {test.minnesota?.placement?.attempt2 || "N/A"}
            </p>
          </div>
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Total:</strong>{" "}
              {test.minnesota?.placement?.total || "N/A"}
            </p>
          </div>
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Escala:</strong>{" "}
              {test.minnesota?.placement?.scale || "N/A"}
            </p>
          </div>
          <h2 className="col-span-4 text-lg font-semibold text-black text-center">
            ROTACION
          </h2>
          {/* MINNESOTA ROTATION centered */}
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Intento 1:</strong>{" "}
              {test.minnesota?.rotation?.attempt1 || "N/A"}
            </p>
          </div>
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Intento 2:</strong>{" "}
              {test.minnesota?.rotation?.attempt2 || "N/A"}
            </p>
          </div>
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Total:</strong> {test.minnesota?.rotation?.total || "N/A"}
            </p>
          </div>
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Escala:</strong>{" "}
              {test.minnesota?.rotation?.scale || "N/A"}
            </p>
          </div>
          <h2 className="col-span-4 text-lg font-semibold text-black text-center">
            DESPLAZAMIENTO
          </h2>
          {/* MINNESOTA DISPLACEMENT centered */}
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Intento 1:</strong>{" "}
              {test.minnesota?.displacement?.attempt1 || "N/A"}
            </p>
          </div>
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Intento 2:</strong>{" "}
              {test.minnesota?.displacement?.attempt2 || "N/A"}
            </p>
          </div>
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Total:</strong>{" "}
              {test.minnesota?.displacement?.total || "N/A"}
            </p>
          </div>
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Escala:</strong>{" "}
              {test.minnesota?.displacement?.scale || "N/A"}
            </p>
          </div>
          <hr className="col-span-4 my-4" />
          <h1 className="col-span-4 text-center text-xl font-bold text-black">
            PURDUE
          </h1>
          {/* PURDUE SUBHEADERS centered */}
          <h2 className="col-span-2 text-lg font-semibold text-black text-center">
            MANO DOMINANTE
          </h2>
          <h2 className="col-span-2 text-lg font-semibold text-black text-center">
            MANO NO DOMINANTE
          </h2>
          {/* PURDUE HANDS centered */}
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Numérica:</strong>{" "}
              {test.purdue?.dominantHand?.value || "N/A"}
            </p>
          </div>
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Escala:</strong>{" "}
              {test.purdue?.dominantHand?.scale || "N/A"}
            </p>
          </div>
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Numérica:</strong>{" "}
              {test.purdue?.nonDominantHand?.value || "N/A"}
            </p>
          </div>
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Escala:</strong>{" "}
              {test.purdue?.nonDominantHand?.scale || "N/A"}
            </p>
          </div>
          <h2 className="col-span-2 text-lg font-semibold text-black text-center">
            AMBAS MANOS
          </h2>
          <h2 className="col-span-2 text-lg font-semibold text-black text-center">
            ENSAMBLE
          </h2>
          {/* PURDUE BOTH/ASSEMBLY centered */}
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Numérica:</strong>{" "}
              {test.purdue?.bothHands?.value || "N/A"}
            </p>
          </div>
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Escala:</strong> {test.purdue?.bothHands?.scale || "N/A"}
            </p>
          </div>
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Numérica:</strong> {test.purdue?.assembly?.value || "N/A"}
            </p>
          </div>
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Escala:</strong> {test.purdue?.assembly?.scale || "N/A"}
            </p>
          </div>

          <div className="col-span-4 pdf-break-avoid">
            <hr className="col-span-4 my-4" />
            <h1 className="text-center text-xl font-bold text-black">
              TEST DE JUICIO DE ACTIVIDAD
            </h1>

            {/* Se define un grid interno de 4 columnas para mantener el layout original */}
            <div className="grid grid-cols-4 gap-4">
              <h2 className="col-span-4 text-lg font-semibold text-black text-center">
                CON DISTRACTOR
              </h2>
              {/* ACTIVITY J results */}
              <div className="col-span-2">
                <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
                  <strong>Aciertos:</strong> {test.activityJ?.value || "N/A"}
                </p>
              </div>
              <div className="col-span-2">
                <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
                  <strong>Escala:</strong> {test.activityJ?.scale || "N/A"}
                </p>
              </div>
            </div>
          </div>

          <hr className="col-span-4 my-4" />
          {/* ==================== REACTION (VISTA DE RESULTADOS) ==================== */}
          <h1 className="col-span-4 text-center text-xl font-bold text-black">
            TEST DE REACCION (VISION PERIFERICA)
          </h1>

          {/* --- Encabezados de Columna centered --- */}
          <h2 className="col-span-2 text-lg font-semibold text-black text-center">
            RESULTADO
          </h2>
          <h2 className="col-span-2 text-lg font-semibold text-black text-center">
            ESCALA
          </h2>

          {/* --- Columna de Resultados centered --- */}
          <div className="col-span-2">
            {/* Intento 1 */}
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Intento 1 (Aciertos):</strong>{" "}
              {test.reaction?.attempt1 || "N/A"}
            </p>

            {/* Intento 2 */}
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Intento 2 (Aciertos):</strong>{" "}
              {test.reaction?.attempt2 || "N/A"}
            </p>

            {/* Total (Promedio) */}
            <p className="w-full font-bold text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>TOTAL (Promedio):</strong> {test.reaction?.total || "N/A"}
            </p>
          </div>

          {/* --- Columna de Escala centered (using flex to center) --- */}
          <div className="col-span-2">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 h-full flex items-center justify-center">
              <strong>Escala:</strong> {test.reaction?.scale || "N/A"}
            </p>
          </div>

          <hr className="col-span-4 my-4" />
          <h1 className="col-span-4 text-center text-xl font-bold text-black">
            TEST DE ESTRELLA
          </h1>
          {/* STARS SUBHEADERS centered */}
          <h2 className="col-span-2 text-lg font-semibold text-black text-center">
            TIEMPO (seg)
          </h2>
          <h2 className="col-span-2 text-lg font-semibold text-black text-center">
            ERRORES (toques)
          </h2>
          {/* STARS TIME centered */}
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Tiempo:</strong> {test.stars?.time?.value || "N/A"}
            </p>
          </div>
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Escala:</strong> {test.stars?.time?.scale || "N/A"}
            </p>
          </div>
          {/* STARS ERRORS centered */}
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Errores:</strong>{" "}
              {test.stars?.errorResults?.value || "N/A"}
            </p>
          </div>
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Escala:</strong>{" "}
              {test.stars?.errorResults?.scale || "N/A"}
            </p>
          </div>
          <hr className="col-span-4 my-4" />
          <h1 className="col-span-4 text-center text-xl font-bold text-black">
            WIRE GAME
          </h1>
          {/* WIRE GAME centered */}
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Tiempo:</strong> {test.wireGame?.time || "N/A"}
            </p>
          </div>
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Errores:</strong> {test.wireGame?.errorsCount || "N/A"}
            </p>
          </div>
          <div className="col-span-2">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Nivel:</strong> {test.wireGame?.scale || "N/A"}
            </p>
          </div>
          <hr className="col-span-4 my-4" />
          <h1 className="col-span-4 text-center text-xl font-bold text-black">
            AGUDEZA VISUAL
          </h1>
          {/* VISUAL ACUITY centered */}
          <div className="col-span-2">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Snellen:</strong> {test.visualAcuity?.value || "N/A"}
            </p>
          </div>
          <div className="col-span-2">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Categoría:</strong> {test.visualAcuity?.category || "N/A"}
            </p>
          </div>
          <hr className="col-span-4 my-4" />
          <h1 className="col-span-4 text-center text-xl font-bold text-black">
            DEDOS
          </h1>
          {/* FINGERS centered */}
          <div className="col-span-2">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Tiempo:</strong> {test.fingers?.time || "N/A"}
            </p>
          </div>
          <div className="col-span-2">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Nivel:</strong> {test.fingers?.scale || "N/A"}
            </p>
          </div>

          <hr className="col-span-4 my-4 pdf-break-avoid" />
          <h1 className="col-span-4 text-center text-xl font-bold text-black">
            TEST DE ISHIHARA (DALTONISMO)
          </h1>
          {/* ISHIHARA centered */}
          <div className="col-span-2">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>% Visión Normal:</strong>{" "}
              {test.ishihara?.normalVision || "N/A"}
            </p>
          </div>
          <div className="col-span-2">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>% Protanopia:</strong>{" "}
              {test.ishihara?.protanopia || "N/A"}
            </p>
          </div>
          <div className="col-span-2">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>% Deuteranopia:</strong>{" "}
              {test.ishihara?.deuteranopia || "N/A"}
            </p>
          </div>
          <div className="col-span-2">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>% Total Daltonismo:</strong>{" "}
              {test.ishihara?.totalColorBlindness || "N/A"}
            </p>
          </div>

          <hr className="col-span-4 my-4" />
          <h1 className="col-span-4 text-center text-xl font-bold text-black">
            LUMOSITY
          </h1>
          {/* LUMOSITY SUBHEADERS centered */}
          <h2 className="col-span-2 text-lg font-semibold text-black text-center">
            TREN
          </h2>
          <h2 className="col-span-2 text-lg font-semibold text-black text-center">
            MEMORIAS DEL MAR
          </h2>
          {/* LUMOSITY TREN centered */}
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Puntos:</strong> {test.lumosity?.train?.value || "N/A"}
            </p>
          </div>
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Nivel:</strong> {test.lumosity?.train?.scale || "N/A"}
            </p>
          </div>
          {/* LUMOSITY SEA MEMORY centered */}
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Puntos:</strong>{" "}
              {test.lumosity?.seaMemory?.value || "N/A"}
            </p>
          </div>
          <div className="col-span-1">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Nivel:</strong> {test.lumosity?.seaMemory?.scale || "N/A"}
            </p>
          </div>
          <h2 className="col-span-4 text-lg font-semibold text-black text-center">
            AVES
          </h2>
          {/* LUMOSITY BIRDS centered */}
          <div className="col-span-2">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Puntos:</strong> {test.lumosity?.birds?.value || "N/A"}
            </p>
          </div>
          <div className="col-span-2">
            <p className="w-full bg-white text-black px-4 py-2 rounded-md my-2 text-center">
              <strong>Nivel:</strong> {test.lumosity?.birds?.scale || "N/A"}
            </p>
          </div>

          <hr className="col-span-4 my-4" />
          <h1 className="col-span-4 text-center text-xl font-bold text-black">
            OBSERVACIONES
          </h1>
          {/* OBSERVATIONS left-aligned by default (as it is paragraph text) */}
          <div className="col-span-4">
            <p className="w-full bg-gray-50 text-black px-4 py-4 rounded-md whitespace-pre-wrap border border-gray-100">
              {test.observaciones || "No se registraron observaciones."}
            </p>
          </div>

          {/* Recomendación de profesión */}
          <hr className="col-span-4 my-4" />
          <div className="col-span-4">
            <ProfessionRecommendation testId={id} />
          </div>

          <div className="flex justify-center col-span-4">
            <button
              id="pdf-button"
              onClick={generatePDF}
              className="bg-blueSena text-white px-4 py-2 rounded-md hover:bg-blue-600"
            >
              Descargar PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TestEmpresa;
