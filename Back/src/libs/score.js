// libs/score.js

import { normalize, RANGES } from "./normalization.js";

export const normalizeTestField = (
  value,
  min,
  max,
  invert = false,
  clamp = true
) => {
  if (value == null) return 0;
  let score = ((value - min) / (max - min)) * 100;
  if (invert) score = 100 - score;
  if (clamp) score = Math.min(Math.max(score, 0), 200); // admitimos scores >100 para excelencia
  return score;
};

export const getMinnesotaRawScore = (test) => {
  if (!test.minnesota) return 0;
  const scores = [];
  ["placement", "rotation", "displacement"].forEach((field) => {
    if (test.minnesota[field]?.total != null) {
      const rawScore = normalize(
        test.minnesota[field].total,
        RANGES.minnesota[field].min,
        RANGES.minnesota[field].max,
        true,
        true
      );
      if (rawScore != null) scores.push(rawScore);
    }
  });
  return scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
};

export const getPurdueRawScore = (test) => {
  if (!test.purdue) return 0;
  const scores = [];
  ["dominantHand", "nonDominantHand", "bothHands", "assembly"].forEach(
    (field) => {
      if (test.purdue[field]?.value != null) {
        const rawScore = normalize(
          test.purdue[field].value,
          RANGES.purdue[field].min,
          RANGES.purdue[field].max,
          false,
          true
        );
        if (rawScore != null) scores.push(rawScore);
      }
    }
  );
  return scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
};

export const getLumosityRawScore = (test) => {
  if (!test.lumosity) return 0;
  const scores = [];
  ["train", "seaMemory", "birds"].forEach((field) => {
    if (test.lumosity[field]?.value != null) {
      const rawScore = normalize(
        test.lumosity[field].value,
        RANGES.lumosity[field].min,
        RANGES.lumosity[field].max,
        false,
        true
      );
      if (rawScore != null) scores.push(rawScore);
    }
  });
  return scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
};

export const getStarsRawScore = (test) => {
  if (!test.stars) return 0;
  const scores = [];
  ["time", "errorResults"].forEach((field) => {
    if (test.stars[field]?.value != null) {
      const rawScore = normalize(
        test.stars[field].value,
        RANGES.stars[field].min,
        RANGES.stars[field].max,
        true,
        true
      );
      if (rawScore != null) scores.push(rawScore);
    }
  });
  return scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
};

export const getRawScores = (test) => ({
  minnesota: getMinnesotaRawScore(test),
  purdue: getPurdueRawScore(test),
  lumosity: getLumosityRawScore(test),
  stars: getStarsRawScore(test),
});

export const computeTestFieldScores = (test) => {
  const fieldScores = getTestFieldScores(test, RANGES);
  const rawScores = getRawScores(test);
  return { fieldScores, rawScores };
};

export const getTestFieldScores = (test, RANGES) => {
  const VA_RANGES = {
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

  return {
    minnesota: getMinnesotaRawScore(test),
    purdue: getPurdueRawScore(test),
    activityJ:
      test.activityJ?.value != null
        ? normalizeTestField(
            test.activityJ.value,
            RANGES.activityJ.min,
            RANGES.activityJ.max
          )
        : 0,
    wireGame:
      test.wireGame?.time != null && test.wireGame?.errorsCount != null
        ? (() => {
            const timeScore = normalizeTestField(
              test.wireGame.time,
              RANGES.wireGame.time.min,
              RANGES.wireGame.time.max,
              true
            );
            const errorScore = normalizeTestField(
              test.wireGame.errorsCount,
              RANGES.wireGame.errorsCount.min,
              RANGES.wireGame.errorsCount.max,
              true
            );
            return (timeScore + errorScore) / 2;
          })()
        : 0,
    stars: getStarsRawScore(test),
    reaction:
      test.reaction?.total != null
        ? normalizeTestField(
            test.reaction.total,
            RANGES.reaction.min,
            RANGES.reaction.max
          )
        : 0,
    fingers:
      test.fingers?.time != null
        ? normalizeTestField(
            test.fingers.time,
            RANGES.fingers.min,
            RANGES.fingers.max,
            true
          )
        : 0,
    ishihara: test.ishihara?.totalAverage || 0,
    visualAcuity: test.visualAcuity?.value
      ? normalizeTestField(VA_RANGES[test.visualAcuity.value] || 0, 1, 11)
      : 0,
    lumosity: test.lumosity?.totalAverage || 0,
  };
};
