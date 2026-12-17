// professionHelper.js

/**
 * Calcula las mejores habilidades de un test según un umbral y detecta empates.
 * @param {Object} fieldScores - Scores por cada habilidad.
 * @param {number} COMPETENCE_THRESHOLD - Umbral mínimo para considerar habilidad válida.
 * @param {number} TIE_THRESHOLD - Porcentaje del top score para considerar empate.
 * @returns {Object} bestTestFields, topScore, hasTie
 */
export const getBestTestFields = (
  fieldScores,
  COMPETENCE_THRESHOLD = 50,
  TIE_THRESHOLD = 0.95
) => {
  const sortedFields = Object.entries(fieldScores)
    .filter(([_, score]) => score >= COMPETENCE_THRESHOLD)
    .sort(([, a], [, b]) => b - a);

  if (sortedFields.length === 0)
    return { bestTestFields: [], topScore: 0, hasTie: false };

  const topScore = sortedFields[0][1];
  const tieThreshold = topScore * TIE_THRESHOLD;

  const bestTestFields = sortedFields
    .filter(([_, score]) => score >= tieThreshold)
    .map(([field]) => field);

  return { bestTestFields, topScore, hasTie: bestTestFields.length > 1 };
};

/**
 * Calcula relevancia de profesiones según habilidades del test.
 * @param {Array} allProfessions - Array de profesiones de la DB.
 * @param {Object} testFieldScores - Scores por habilidad del test.
 * @param {Array} bestTestFields - Habilidades top.
 * @param {number} COMPETENCE_THRESHOLD - Umbral mínimo para considerar habilidad.
 * @returns {Array} profesiones ordenadas por relevancia
 */
export const computeProfessionsRelevance = (
  allProfessions,
  testFieldScores,
  bestTestFields,
  COMPETENCE_THRESHOLD = 50
) => {
  return allProfessions
    .map((profession) => {
      let relevanceScore = 0;
      let matchingSkills = [];
      let maxSkillScore = 0;
      let baseScoreFromTopSkills = 0;
      let baseScoreFromOtherSkills = 0;
      let excellenceAbsoluteBonus = 0;
      let excellenceRelativeBonus = 0;

      profession.linked_skills.forEach((skill) => {
        const score = testFieldScores[skill.test_field] || 0;

        if (score >= COMPETENCE_THRESHOLD) {
          matchingSkills.push(skill.test_field);
          maxSkillScore = Math.max(maxSkillScore, score);

          if (bestTestFields.includes(skill.test_field)) {
            const topScore = score * 2;
            relevanceScore += topScore;
            baseScoreFromTopSkills += topScore;
          } else {
            const otherScore = score * 0.5;
            relevanceScore += otherScore;
            baseScoreFromOtherSkills += otherScore;
          }
        }
      });

      // Bonificación absoluta si alguna habilidad top > 100
      if (maxSkillScore > 100) {
        const bonus = (maxSkillScore - 100) * 1.5;
        relevanceScore += bonus;
        excellenceAbsoluteBonus += bonus;
      }

      // Bonificación relativa: promedio de habilidades top >100
      const topScores = matchingSkills
        .filter((s) => bestTestFields.includes(s) && testFieldScores[s] > 100)
        .map((s) => testFieldScores[s]);
      if (topScores.length > 1) {
        const relativeBonus =
          (topScores.reduce((a, b) => a + b, 0) / topScores.length - 100) * 0.5;
        relevanceScore += relativeBonus;
        excellenceRelativeBonus += relativeBonus;
      }

      const matchesMultipleTopSkills = matchingSkills.filter((s) =>
        bestTestFields.includes(s)
      ).length;

      // Percentile relativo al test
      const scoresArray = Object.values(testFieldScores);
      const percentileRank =
        scoresArray.length > 1
          ? ((Math.max(...matchingSkills.map((s) => testFieldScores[s])) -
              Math.min(...scoresArray)) /
              (Math.max(...scoresArray) - Math.min(...scoresArray))) *
            100
          : maxSkillScore;

      return {
        profession,
        relevanceScore,
        maxSkillScore,
        matchingSkills,
        matchesMultipleTopSkills,
        percentileRank,
        debugBreakdown: {
          baseScoreFromTopSkills,
          baseScoreFromOtherSkills,
          excellenceAbsoluteBonus,
          excellenceRelativeBonus,
        },
      };
    })
    .filter((item) => item.relevanceScore > 0)
    .sort((a, b) => {
      if (b.maxSkillScore !== a.maxSkillScore)
        return b.maxSkillScore - a.maxSkillScore;
      if (b.matchesMultipleTopSkills !== a.matchesMultipleTopSkills)
        return b.matchesMultipleTopSkills - a.matchesMultipleTopSkills;
      return b.relevanceScore - a.relevanceScore;
    });
};
