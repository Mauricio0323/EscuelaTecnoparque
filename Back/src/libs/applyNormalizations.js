// back/src/libs/applyNormalizations.js
import {
  normalize,
  getMinnesotaScale,
  getPurdueScale,
  getStarsScale,
  getWireGameScale,
  getLumosityScale,
  getVisualAcuityCategory,
  getFingersScale,
  getReactionScale,
  getActivityJScale,
  calculateGlobalScore,
  RANGES,
} from "./normalization.js";

// Helper genérico: calcula normalizado + rawNormalizado
const getNormalizedPair = (value, min, max, isLessBetter = false) => ({
  normalized: normalize(value, min, max, isLessBetter, false),
  rawNormalized: normalize(value, min, max, isLessBetter, true),
});

export const applyNormalizations = (doc) => {
  // Minnesota
  ["placement", "rotation", "displacement"].forEach((type) => {
    const field = doc.minnesota?.[type];
    if (field?.total != null) {
      field.scale = getMinnesotaScale(field.total, type);
      const { normalized, rawNormalized } = getNormalizedPair(
        field.total,
        RANGES.minnesota[type].min,
        RANGES.minnesota[type].max,
        true // menos es mejor
      );
      field.normalized = normalized;
      field.rawNormalized = rawNormalized;
    }
  });

  // Purdue
  ["dominantHand", "nonDominantHand", "bothHands", "assembly"].forEach(
    (type) => {
      const field = doc.purdue?.[type];
      if (field?.value != null) {
        field.scale = getPurdueScale(field.value, type);
        const { normalized, rawNormalized } = getNormalizedPair(
          field.value,
          RANGES.purdue[type].min,
          RANGES.purdue[type].max
        );
        field.normalized = normalized;
        field.rawNormalized = rawNormalized;
      }
    }
  );

  // Estrella
  ["time", "errorResults"].forEach((type) => {
    const field = doc.stars?.[type];
    if (field?.value != null) {
      field.scale = getStarsScale(field.value, type);
      const { normalized, rawNormalized } = getNormalizedPair(
        field.value,
        RANGES.stars[type].min,
        RANGES.stars[type].max,
        true // menos es mejor
      );
      field.normalized = normalized;
      field.rawNormalized = rawNormalized;
    }
  });

  //  WireGame - Normalización compuesta
  // En WireGame, el tiempo y los errores están correlacionados
  if (doc.wireGame?.time != null && doc.wireGame?.errorsCount != null) {
    doc.wireGame.scale = getWireGameScale(
      doc.wireGame.time,
      doc.wireGame.errorsCount
    );

    const time = getNormalizedPair(
      doc.wireGame.time,
      RANGES.wireGame.time.min,
      RANGES.wireGame.time.max,
      true
    );
    const errors = getNormalizedPair(
      doc.wireGame.errorsCount,
      RANGES.wireGame.errorsCount.min,
      RANGES.wireGame.errorsCount.max,
      true
    );

    doc.wireGame.normalized = (time.normalized + errors.normalized) / 2;
    doc.wireGame.rawNormalized =
      (time.rawNormalized + errors.rawNormalized) / 2;
  }

  // Lumosity
  ["train", "seaMemory", "birds"].forEach((type) => {
    const field = doc.lumosity?.[type];
    if (field?.value != null) {
      field.scale = getLumosityScale(field.value, type);
      const { normalized, rawNormalized } = getNormalizedPair(
        field.value,
        RANGES.lumosity[type].min,
        RANGES.lumosity[type].max
      );
      field.normalized = normalized;
      field.rawNormalized = rawNormalized;
    }
  });

  if (doc.lumosity) {
    const lumosityScores = ["train", "seaMemory", "birds"]
      .map((t) => doc.lumosity?.[t]?.normalized)
      .filter((s) => s != null && !isNaN(s));

    if (lumosityScores.length > 0) {
      doc.lumosity.totalAverage =
        lumosityScores.reduce((sum, s) => sum + s, 0) / lumosityScores.length;
    }
  }

  // Agudeza Visual
  if (doc.visualAcuity?.value) {
    doc.visualAcuity.category = getVisualAcuityCategory(doc.visualAcuity.value);
  }

  // Dedos
  if (doc.fingers?.time != null) {
    doc.fingers.scale = getFingersScale(doc.fingers.time);
    const { normalized, rawNormalized } = getNormalizedPair(
      doc.fingers.time,
      RANGES.fingers.min,
      RANGES.fingers.max,
      true // menos es mejor
    );
    doc.fingers.normalized = normalized;
    doc.fingers.rawNormalized = rawNormalized;
  }

  // Reacción (visión periférica)
  const reactionData = doc.reaction;
  if (reactionData?.attempt1 != null && reactionData?.attempt2 != null) {
    reactionData.total = (reactionData.attempt1 + reactionData.attempt2) / 2;
    const result = reactionData.total;
    reactionData.scale = getReactionScale(result);

    const { normalized, rawNormalized } = getNormalizedPair(
      result,
      RANGES.reaction.min,
      RANGES.reaction.max,
      false // más es mejor
    );
    reactionData.normalized = normalized;
    reactionData.rawNormalized = rawNormalized;
  }

  // Ishihara - CORREGIDO con validación
  if (doc.ishihara?.normalVision != null) {
    const normalVision = doc.ishihara.normalVision;
    const protanopia = doc.ishihara.protanopia || 0;
    const deuteranopia = doc.ishihara.deuteranopia || 0;
    const totalColorBlindness = doc.ishihara.totalColorBlindness || 0;

    // Validación: La suma de deficiencias no puede exceder 100 - normalVision
    const totalDeficiencies = protanopia + deuteranopia + totalColorBlindness;
    const expectedDeficiency = 100 - normalVision;

    if (Math.abs(totalDeficiencies - expectedDeficiency) > 1) {
      console.warn(
        `Ishihara: Datos inconsistentes. normalVision: ${normalVision}%, ` +
          `deficiencias totales: ${totalDeficiencies}%. ` +
          `Se usará solo normalVision como score final.`
      );
    }

    // Usar normalVision como score final (0-100)
    doc.ishihara.totalAverage = normalVision;
  }
  // Juicio de Actividad
  if (doc.activityJ?.value != null) {
    doc.activityJ.scale = getActivityJScale(doc.activityJ.value);

    const result = getNormalizedPair(
      doc.activityJ.value,
      RANGES.activityJ.min,
      RANGES.activityJ.max,
      false // más es mejor
    );

    console.log("getNormalizedPair(activityJ) result:", result);

    if (result) {
      doc.activityJ.normalized = result.normalized;
      doc.activityJ.rawNormalized = result.rawNormalized;
    } else {
      console.warn("getNormalizedPair devolvió undefined para activityJ");
    }
  }

  doc.globalScore = calculateGlobalScore(doc);

  return doc;
};
