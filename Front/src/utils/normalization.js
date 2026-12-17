// Rangos de referencia para la normalización (min y max).
// Los rangos se definen según el documento de escalas y pruebas.
const RANGES = {
  minnesota: {
    placement: { min: 1, max: 139 },
    rotation: { min: 1, max: 113 },
    displacement: { min: 1, max: 106 },
  },
  purdue: {
    dominantHand: { min: 16, max: 21 },
    nonDominantHand: { min: 14, max: 20 },
    bothHands: { min: 13, max: 18 },
    assembly: { min: 37, max: 52 },
  },
  fingers: { min: 1, max: 300 },
  stars: {
    time: { min: 1, max: 190 },
    errorResults: { min: 1, max: 44 },
  },
  wireGame: {
    time: { min: 36, max: 41 },
    errorsCount: { min: 1, max: 5 },
  },
  lumosity: {
    train: { min: 3000, max: 10001 },
    seaMemory: { min: 16100, max: 39901 },
    birds: { min: 4300, max: 15251 },
  },
  reaction: {
    min: 1, // Asumimos 1 como el puntaje más bajo posible.
    max: 64, // Usamos el inicio de la categoría "MUY ALTO" como el máximo de normalización.
  },
  activityJ: { min: 0, max: 100 },
  visualAcuity: {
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
  },
};

// Normaliza un valor en una escala de 0 a 100.
// Si `isLessBetter` es true (ej. tiempo), la escala se invierte.
// En /shared/normalization.js
const normalize = (
  value,
  min,
  max,
  isLessBetter = false,
  returnRaw = false
) => {
  if (value === null || value === undefined) return null;

  // 1. Clamping del Valor de Entrada (Lo que evita que la fórmula se vuelva loca)
  //    Si el valor es mejor que 'min' (en pruebas 'Menos es Mejor'), se usa 'min'.
  const clampedValue = Math.max(min, Math.min(value, max));

  // 2. Cálculo base del porcentaje (0-100)
  let normalized = ((clampedValue - min) / (max - min)) * 100;

  // 3. Inversión si "Menos es Mejor"
  if (isLessBetter) {
    // Aquí es donde un valor mejor que el 'min' (que ahora es 'min' por el clamping)
    // se convierte en 100%.
    normalized = 100 - normalized;
  }

  // 4. LÓGICA CONDICIONAL DE CLAMPING FINAL
  if (returnRaw) {
    // Si queremos el valor REAL (> 100%) para la sección de Habilidades Destacadas.
    // Recalculamos usando el valor original para obtener el 115%.
    // Nota: Esta parte asume que tu cálculo de 115% viene de un valor
    //       crudo que el clamping original había forzado a 'min' o 'max'.

    // Para obtener el 115% de manera precisa, usamos el valor original (sin clamping)
    let rawNormalized = ((value - min) / (max - min)) * 100;
    if (isLessBetter) {
      rawNormalized = 100 - rawNormalized;
    }
    return rawNormalized;
  }

  // Si returnRaw es false (DEFAULT), forzamos el límite estricto de 100%
  // Este es el valor que usarás para los promedios globales.
  return Math.max(0, Math.min(normalized, 100));
};
// Minnesota (Menos es mejor)
export const getMinnesotaScale = (total, type) => {
  const ranges = {
    placement: {
      "MUY ALTO": [1, 107],
      ALTO: [108, 116],
      MEDIO: [117, 127],
      BAJO: [128, 138],
      "MUY BAJO": [139, Infinity],
    },
    rotation: {
      "MUY ALTO": [1, 84],
      ALTO: [85, 93],
      MEDIO: [94, 103],
      BAJO: [104, 112],
      "MUY BAJO": [113, Infinity],
    },
    displacement: {
      "MUY ALTO": [1, 84],
      ALTO: [85, 90],
      MEDIO: [91, 97],
      BAJO: [98, 105],
      "MUY BAJO": [106, Infinity],
    },
  };
  const typeRanges = ranges[type];
  for (const scale in typeRanges) {
    if (total >= typeRanges[scale][0] && total <= typeRanges[scale][1]) {
      return scale;
    }
  }
  return "NO APLICA";
};

// Purdue (Más es mejor)
export const getPurdueScale = (total, type) => {
  const ranges = {
    dominantHand: {
      "MUY BAJO": [-Infinity, 16],
      BAJO: [17, 17],
      MEDIO: [18, 19],
      ALTO: [20, 20],
      "MUY ALTO": [21, Infinity],
    },
    nonDominantHand: {
      "MUY BAJO": [-Infinity, 14],
      BAJO: [15, 16],
      MEDIO: [17, 17],
      ALTO: [18, 19],
      "MUY ALTO": [20, Infinity],
    },
    bothHands: {
      "MUY BAJO": [-Infinity, 13],
      BAJO: [14, 14],
      MEDIO: [15, 16],
      ALTO: [17, 17],
      "MUY ALTO": [18, Infinity],
    },
    assembly: {
      "MUY BAJO": [-Infinity, 37],
      BAJO: [38, 42],
      MEDIO: [43, 46],
      ALTO: [47, 51],
      "MUY ALTO": [52, Infinity],
    },
  };
  const typeRanges = ranges[type];
  for (const scale in typeRanges) {
    if (total >= typeRanges[scale][0] && total <= typeRanges[scale][1]) {
      return scale;
    }
  }
  return "NO APLICA";
};

// Reacción a Visión Periférica (Más es mejor)
export const getReactionScale = (total) => {
  const ranges = {
    "MUY BAJO": [-Infinity, 43],
    BAJO: [44, 50],
    MEDIO: [51, 56],
    ALTO: [57, 63],
    "MUY ALTO": [64, Infinity],
  };
  for (const scale in ranges) {
    if (total >= ranges[scale][0] && total <= ranges[scale][1]) {
      return scale;
    }
  }
  return "NO APLICA";
};

// Juicio de Actividad (Más es mejor)
export const getActivityJScale = (value) => {
  if (value >= 100) return "MUY ALTA";
  if (value >= 90) return "ALTA";
  if (value >= 80) return "MEDIA";
  return "BAJA";
};
// Dedos (Menos es mejor)
export const getFingersScale = (time) => {
  if (time >= 301) return "NO TERMINO";
  const ranges = {
    "MUY ALTO": [1, 82],
    ALTO: [83, 141],
    MEDIO: [142, 180],
    BAJO: [181, 271],
    "MUY BAJO": [272, 300],
  };
  for (const scale in ranges) {
    if (time >= ranges[scale][0] && time <= ranges[scale][1]) {
      return scale;
    }
  }
  return "NO APLICA";
};

// Estrella (Menos es mejor)
export const getStarsScale = (total, type) => {
  const ranges = {
    time: {
      "MUY ALTO": [1, 100],
      ALTO: [101, 127],
      MEDIO: [128, 152],
      BAJO: [153, 189],
      "MUY BAJO": [190, Infinity],
    },
    errorResults: {
      "MUY ALTO": [1, 5],
      ALTO: [6, 11],
      MEDIO: [12, 22],
      BAJO: [23, 43],
      "MUY BAJO": [44, Infinity],
    },
  };
  const typeRanges = ranges[type];
  for (const scale in typeRanges) {
    if (total >= typeRanges[scale][0] && total <= typeRanges[scale][1]) {
      return scale;
    }
  }
  return "NO APLICA";
};

// WireGame (Combinado)
export const getWireGameScale = (time, errorsCount) => {
  if (time <= 36 && (errorsCount === 0 || errorsCount === 1)) return "ALTO";
  if (time >= 37 && time <= 40 && errorsCount >= 2 && errorsCount <= 4)
    return "MEDIO";
  if (time >= 41 && errorsCount >= 5) return "BAJO";
  return "NO APLICA";
};

// Lumosity (Más es mejor)
export const getLumosityScale = (total, type) => {
  const ranges = {
    train: {
      "MUY BAJO": [-Infinity, 3000],
      BAJO: [3001, 5500],
      MEDIO: [5501, 7600],
      ALTO: [7601, 10000],
      "MUY ALTO": [10001, Infinity],
    },
    seaMemory: {
      "MUY BAJO": [-Infinity, 16100],
      BAJO: [16101, 22600],
      MEDIO: [22601, 31000],
      ALTO: [31001, 39900],
      "MUY ALTO": [39901, Infinity],
    },
    birds: {
      "MUY BAJO": [-Infinity, 4300],
      BAJO: [4301, 7600],
      MEDIO: [7601, 11150],
      ALTO: [11151, 15250],
      "MUY ALTO": [15251, Infinity],
    },
  };
  const typeRanges = ranges[type];
  for (const scale in typeRanges) {
    if (total >= typeRanges[scale][0] && total <= typeRanges[scale][1]) {
      return scale;
    }
  }
  return "NO APLICA";
};

// Agudeza Visual
export const getVisualAcuityCategory = (value) => {
  switch (value) {
    case "20/200":
    case "20/100":
    case "20/70":
    case "20/50":
    case "20/40":
    case "20/30":
    case "20/25":
      return "Deficiente";
    case "20/20":
    case "20/15":
    case "20/12":
    case "20/10":
      return "Buena";
    default:
      return "NO APLICA";
  }
};

// Agrega la lógica para el cálculo del puntaje global.
export const calculateGlobalScore = (doc) => {
  const scores = [];

  // Pruebas que tienen sub-pruebas o múltiples valores
  // 1. Minnesota
  const minnesotaScores = [];
  if (doc.minnesota && doc.minnesota.placement?.normalized !== null)
    minnesotaScores.push(doc.minnesota.placement.normalized);
  if (doc.minnesota && doc.minnesota.rotation?.normalized !== null)
    minnesotaScores.push(doc.minnesota.rotation.normalized);
  if (doc.minnesota && doc.minnesota.displacement?.normalized !== null)
    minnesotaScores.push(doc.minnesota.displacement.normalized);
  if (minnesotaScores.length > 0) {
    doc.minnesota.totalAverage =
      minnesotaScores.reduce((sum, score) => sum + score, 0) /
      minnesotaScores.length;
    scores.push(doc.minnesota.totalAverage);
  }

  // 2. Purdue
  const purdueScores = [];
  if (doc.purdue && doc.purdue.dominantHand?.normalized !== null)
    purdueScores.push(doc.purdue.dominantHand.normalized);
  if (doc.purdue && doc.purdue.nonDominantHand?.normalized !== null)
    purdueScores.push(doc.purdue.nonDominantHand.normalized);
  if (doc.purdue && doc.purdue.bothHands?.normalized !== null)
    purdueScores.push(doc.purdue.bothHands.normalized);
  if (doc.purdue && doc.purdue.assembly?.normalized !== null)
    purdueScores.push(doc.purdue.assembly.normalized);
  if (purdueScores.length > 0) {
    doc.purdue.totalAverage =
      purdueScores.reduce((sum, score) => sum + score, 0) / purdueScores.length;
    scores.push(doc.purdue.totalAverage);
  }

  // 3. Lumosity
  const lumosityScores = [];
  if (doc.lumosity && doc.lumosity.train?.normalized !== null)
    lumosityScores.push(doc.lumosity.train.normalized);
  if (doc.lumosity && doc.lumosity.seaMemory?.normalized !== null)
    lumosityScores.push(doc.lumosity.seaMemory.normalized);
  if (doc.lumosity && doc.lumosity.birds?.normalized !== null)
    lumosityScores.push(doc.lumosity.birds.normalized);
  if (lumosityScores.length > 0) {
    doc.lumosity.totalAverage =
      lumosityScores.reduce((sum, score) => sum + score, 0) /
      lumosityScores.length;
    scores.push(doc.lumosity.totalAverage);
  }

  // Pruebas con un solo valor
  if (doc.fingers?.normalized !== null) scores.push(doc.fingers.normalized);
  if (
    doc.stars?.time?.normalized !== null &&
    doc.stars.errorResults?.normalized !== null
  ) {
    // Promedio del tiempo y los errores
    scores.push(
      (doc.stars.time.normalized + doc.stars.errorResults.normalized) / 2
    );
  }

  if (doc.wireGame?.normalized !== null) scores.push(doc.wireGame.normalized);

  // Juicio de Actividad
  if (doc.activityJ?.normalized !== null) {
    scores.push(doc.activityJ.normalized);
  }
  // Ishihara
  if (doc.ishihara?.totalAverage != null) {
    scores.push(doc.ishihara.totalAverage);
  }

  // Reacción a Visión Periférica
  if (doc.reaction?.normalized !== null) scores.push(doc.reaction.normalized);

  // Agudeza Visual - Normalizar
  if (doc.visualAcuity?.value) {
    const value = doc.visualAcuity.value;
    const normalizedValue = normalize(RANGES.visualAcuity[value], 1, 11, false);
    scores.push(normalizedValue);
  }

  if (scores.length === 0) return 0;
  const totalScore = scores.reduce((sum, score) => sum + score, 0);
  return totalScore / scores.length;
};

// Exportar las funciones para ser usadas en el modelo
export { normalize, RANGES };
