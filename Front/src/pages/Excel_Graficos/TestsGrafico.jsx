import * as XLSX from "xlsx";

// Helper para acceder a propiedades anidadas de forma segura
const getValue = (obj, path, defaultValue = "-") =>
  path
    .split(".")
    .reduce((o, key) => (o?.[key] != null ? o[key] : defaultValue), obj);

function exportToExcel(tests, currentUser) {
  // Filtrar tests según el rol del usuario
  const filteredTests =
    currentUser?.role === "admin"
      ? tests
      : tests.filter((test) => {
          const testCompanyId = getValue(
            test,
            "company._id",
            getValue(test, "company.id")
          );
          const userCompanyId = getValue(
            currentUser,
            "company._id",
            getValue(currentUser, "company.id")
          );
          return testCompanyId === userCompanyId;
        });

  const worksheet = XLSX.utils.json_to_sheet(
    filteredTests.map((test) => ({
      // 1. CAMPOS GENERALES
      Fecha: getValue(test, "date"),
      Documento: getValue(test, "docnumber"),
      Nombres: getValue(test, "names"),
      Empresa: getValue(test, "company.name"),
      sede: getValue(test, "company.headquarters"),
      "Mano Dominante": getValue(test, "dominanthand"),

      // 2. MINNESOTA - Colocación (placement)
      "Minnes. Colocación 1": getValue(test, "minnesota.placement.attempt1"),
      "Minnes. Colocación 2": getValue(test, "minnesota.placement.attempt2"),
      "Minnes. Colocación Total": getValue(test, "minnesota.placement.total"),
      "Minnes. Escala Colocación": getValue(test, "minnesota.placement.scale"),
      

      // 2. MINNESOTA - Rotación (rotation)
      "Minnes. Rotación 1": getValue(test, "minnesota.rotation.attempt1"),
      "Minnes. Rotación 2": getValue(test, "minnesota.rotation.attempt2"),
      "Minnes. Rotación Total": getValue(test, "minnesota.rotation.total"),
      "Minnes. Escala Rotación": getValue(test, "minnesota.rotation.scale"),
     

      // 2. MINNESOTA - Desplazamiento (displacement)
      "Minnes. Desplazamiento 1": getValue(
        test,
        "minnesota.displacement.attempt1"
      ),
      "Minnes. Desplazamiento 2": getValue(
        test,
        "minnesota.displacement.attempt2"
      ),
      "Minnes. Desplazamiento Total": getValue(
        test,
        "minnesota.displacement.total"
      ),
      "Minnes. Escala Desplazamiento": getValue(
        test,
        "minnesota.displacement.scale"
      ),
      

      // 3. PURDUE - Mano Dominante
      "Purdue Mano Dominante (Tiempo)": getValue(
        test,
        "purdue.dominantHand.value"
      ),
      "Purdue Escala Mano Dominante": getValue(
        test,
        "purdue.dominantHand.scale"
      ),
      

      // 3. PURDUE - Mano No Dominante
      "Purdue Mano No Dominante (Tiempo)": getValue(
        test,
        "purdue.nonDominantHand.value"
      ),
      "Purdue Escala Mano No Dominante": getValue(
        test,
        "purdue.nonDominantHand.scale"
      ),
      

      // 3. PURDUE - Ambas Manos
      "Purdue Ambas Manos (Tiempo)": getValue(test, "purdue.bothHands.value"),
      "Purdue Escala Ambas Manos": getValue(test, "purdue.bothHands.scale"),
      
      // 3. PURDUE - Ensamblaje
      "Purdue Ensamblaje (Tiempo)": getValue(test, "purdue.assembly.value"),
      "Purdue Escala Ensamblaje": getValue(test, "purdue.assembly.scale"),
      

      // 4. ESTRELLAS
      "Estrellas (Tiempo)": getValue(test, "stars.time.value"),
      "Estrellas Escala Tiempo": getValue(test, "stars.time.scale"),
      
      "Estrellas (Errores)": getValue(test, "stars.errorResults.value"),
      "Estrellas Escala Errores": getValue(test, "stars.errorResults.scale"),
      

      // 5. JUEGO DE CABLES (wireGame)
      "Wire Game (Tiempo)": getValue(test, "wireGame.time"),
      "Wire Game (Errores)": getValue(test, "wireGame.errorsCount"),
      "Wire Game Escala": getValue(test, "wireGame.scale"),
      

      // 6. AGUDEZA VISUAL
      "Agudeza Visual (Snellen)": getValue(test, "visualAcuity.value"),
      "Agudeza Visual (Categoría)": getValue(test, "visualAcuity.category"),

      // 7. ISHIHARA
      "% Visión Normal": getValue(test, "ishihara.normalVision"),
      "% Protanopia": getValue(test, "ishihara.protanopia"),
      "% Deuteranopia": getValue(test, "ishihara.deuteranopia"),
      "% Daltonismo Total": getValue(test, "ishihara.totalColorBlindness"),
     

      // 8. REACCIÓN PERIFÉRICA
      "Reacción Periférica (Intento 1)": getValue(test, "reaction.attempt1"),
      "Reacción Periférica (Intento 2)": getValue(test, "reaction.attempt2"),
      "Reacción Periférica (TOTAL Promedio)": getValue(test, "reaction.total"),
      "Reacción Periférica Escala": getValue(test, "reaction.scale"),
      

      // 9. DEDOS
      "Dedos (Tiempo)": getValue(test, "fingers.time"),
      "Dedos Escala": getValue(test, "fingers.scale"),
      

      // 10. JUICIO DE ACTIVIDAD
      "Juicio Actividad (Valor)": getValue(test, "activityJ.value"),
      "Juicio Actividad Escala": getValue(test, "activityJ.scale"),
      

      // 11. LUMOSITY
      "Lumosity Tren (Valor)": getValue(test, "lumosity.train.value"),
      "Lumosity Tren Escala": getValue(test, "lumosity.train.scale"),
     

      "Lumosity Memoria del Mar (Valor)": getValue(
        test,
        "lumosity.seaMemory.value"
      ),
      "Lumosity Memoria del Mar Escala": getValue(
        test,
        "lumosity.seaMemory.scale"
      ),
     

      "Lumosity Aves (Valor)": getValue(test, "lumosity.birds.value"),
      "Lumosity Aves Escala": getValue(test, "lumosity.birds.scale"),
    }))
  );

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "tests");
  XLSX.writeFile(workbook, "tests.xlsx");
}

export default exportToExcel;
