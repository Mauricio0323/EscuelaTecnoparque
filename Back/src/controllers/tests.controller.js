// controllers/tests.controller.js

import Tests from "../models/tests.models.js";
import Professions from "../models/professions.model.js";
import { normalize, RANGES, calculateGlobalScore } from '../libs/normalization.js';
import {
  getTestFieldScores,
  getRawScores,
  computeTestFieldScores,
} from "../libs/score.js";

import {
  getBestTestFields,
  computeProfessionsRelevance,
} from "../libs/professionHelper.js";

const clampScore = (score) =>
  typeof score === "number" ? Math.min(Math.max(score, 0), 100) : score;

const getRecommendedProfessions = async (fieldScores, bestTestFields) => {
  const allProfessions = await Professions.find({});
  const professionsWithScore = computeProfessionsRelevance(
    allProfessions,
    fieldScores,
    bestTestFields
  );
  const recommendedProfessionsMap = new Map();
  const PROFESSIONS_PER_SKILL = 3;

  const hasTie = bestTestFields.length > 1;

  if (hasTie) {
    bestTestFields.forEach((field) => {
      professionsWithScore
        .filter((p) => p.matchingSkills.includes(field))
        .slice(0, PROFESSIONS_PER_SKILL)
        .forEach((p) =>
          recommendedProfessionsMap.set(
            p.profession._id.toString(),
            p.profession
          )
        );
    });
  } else {
    const topField = bestTestFields[0];
    professionsWithScore
      .filter((p) => p.matchingSkills.includes(topField))
      .slice(0, 5)
      .forEach((p) =>
        recommendedProfessionsMap.set(p.profession._id.toString(), p.profession)
      );
  }

  const recommendedProfessions = Array.from(recommendedProfessionsMap.values());
  const debug = professionsWithScore.slice(0, 10).map((p) => ({
    name: p.profession.name,
    maxSkillScore: p.maxSkillScore.toFixed(2),
    matchesTopSkills: p.matchesMultipleTopSkills,
    percentileRank: p.percentileRank.toFixed(2),
    relevanceScore: p.relevanceScore.toFixed(2),
    breakdown: {
      topSkillsBase: p.debugBreakdown.baseScoreFromTopSkills.toFixed(2),
      otherSkillsBase: p.debugBreakdown.baseScoreFromOtherSkills.toFixed(2),
      exceptionalBonus: p.debugBreakdown.excellenceAbsoluteBonus.toFixed(2),
      relativeBonus: p.debugBreakdown.excellenceRelativeBonus.toFixed(2),
    },
    skills: p.matchingSkills,
  }));

  return { recommendedProfessions, debug, hasTie };
};

/**
 * Analiza los resultados de un test y recomienda profesiones
 * La validación de acceso es manejada por el middleware validateAccess
 */
export const analyzeTestResults = async (req, res) => {
  try {
    const { id } = req.params;
    const test = await Tests.findById(id);

    if (!test) {
      return res.status(404).json({ message: "Test no encontrado" });
    }

    const { fieldScores, rawScores } = computeTestFieldScores(test);
    const { bestTestFields, topScore } = getBestTestFields(fieldScores);

    if (bestTestFields.length === 0) {
      return res.status(200).json({
        recommendedProfessions: [],
        bestTestFields: [],
        normalizedScore: 0,
        message: "No se encontraron habilidades válidas (>50%)",
        allScores: fieldScores,
        rawScores,
      });
    }

    const { recommendedProfessions, debug, hasTie } =
      await getRecommendedProfessions(fieldScores, bestTestFields);

    test.recommendedProfessions = recommendedProfessions.map((p) => p._id);
    await test.save();

    res.status(200).json({
      recommendedProfessions,
      bestTestFields,
      normalizedScore: topScore,
      hasTie,
      tieInfo: hasTie
        ? `Empate en ${bestTestFields.join(", ")}`
        : `Habilidad top: ${bestTestFields[0]}`,
      allScores: fieldScores,
      rawScores,
      displayScores: Object.fromEntries(
        Object.entries(fieldScores).map(([k, v]) => [k, clampScore(v)])
      ),
      debug,
    });
  } catch (error) {
    console.error("Error analyzing test results:", error);
    res.status(500).json({
      message: "Error al analizar los resultados del test",
      error: error.message,
    });
  }
};

/**
 * Obtiene todos los tests filtrados automáticamente por rol
 * - Admin: ve todos los tests
 * - ConsultorEmpresa: ve tests de su empresa
 * - Empleado: ve solo sus tests
 * Los filtros son aplicados por el middleware applyRoleFilters
 */
export const getTests = async (req, res) => {
  try {
    // Usar filtros aplicados por el middleware applyRoleFilters
    const filters = req.filters || {};

    // Combinar con query params adicionales si existen
    const finalFilters = { ...(req.query || {}), ...filters };

    const tests = await Tests.find(finalFilters)
      .populate("company", "name headquarters")
      .populate({
        path: "user",
        select: "names docnumber",
      })
      .populate("recommendedProfessions", "name description")
      .sort({ createdAt: -1 });

    // Sanitizar valores antes de enviar al frontend
    const sanitized = tests.map((test) => sanitizeTestForFrontend(test));

    res.status(200).json(sanitized);
  } catch (err) {
    console.error("Error al obtener tests:", err);
    res
      .status(500)
      .json({ message: "Error al obtener tests", error: err.message });
  }
};

/**
 * Obtiene un test específico por su ID
 * La validación de acceso es manejada por el middleware validateAccess
 */
export const getTest = async (req, res) => {
  try {
    const { id } = req.params;

    const test = await Tests.findById(id)
      .populate("company", "name headquarters")
      .populate({
        path: "user",
        select: "names docnumber",
      })
      .populate("recommendedProfessions", "name description");

    if (!test) {
      return res.status(404).json({ message: "Test no encontrado" });
    }

    // Sanitizar para el frontend
    const sanitized = sanitizeTestForFrontend(test);

    res.status(200).json(sanitized);
  } catch (error) {
    console.error("Error al obtener test:", error);
    res.status(500).json({ message: "Error interno al obtener test" });
  }
};

/**
 * Función auxiliar: limpia valores para el frontend
 */
const sanitizeTestForFrontend = (test) => {
  const obj = test.toObject ? test.toObject() : test;

  const clamp = (val) =>
    typeof val === "number" ? Math.min(Math.max(val, 0), 100) : val;

  const sanitizeField = (field) => {
    if (!field) return field;
    if (field.normalized != null) field.normalized = clamp(field.normalized);
    delete field.rawNormalized;
    return field;
  };

  // Limpiar campos específicos
  obj.wireGame = sanitizeField(obj.wireGame);
  obj.fingers = sanitizeField(obj.fingers);
  obj.reaction = sanitizeField(obj.reaction);
  obj.activityJ = sanitizeField(obj.activityJ);
  obj.lumosity = sanitizeField(obj.lumosity);
  obj.purdue = sanitizeField(obj.purdue);
  obj.minnesota = sanitizeField(obj.minnesota);

  return obj;
};

/**
 * Crea un nuevo test
 * Asigna automáticamente la empresa según el rol del usuario
 */
export const createTests = async (req, res) => {
  try {
    // Remover user del body para evitar sobrescrituras
    const { user, company, ...bodyData } = req.body;

    // Determinar el user correcto según el rol
    let assignedUser;
    if (req.user.role === "empleado") {
      // Empleados: SIEMPRE su peopleRef
      assignedUser = req.user.peopleRef;
    } else if (
      req.user.role === "admin" ||
      req.user.role === "consultorEmpresa"
    ) {
      // Admin/Consultor: pueden especificar un user del body, o usar su peopleRef
      assignedUser = user || req.user.peopleRef;
    }

    // Determinar la empresa
    let assignedCompany;
    if (req.user.role !== "admin") {
      // No-admin: SIEMPRE su companyRef
      assignedCompany = req.user.companyRef;
    } else {
      // Admin: puede especificar la empresa del body
      assignedCompany = company;
    }

    const testData = {
      ...bodyData,
      user: assignedUser,
      company: assignedCompany,
    };

    console.log(" createTests - Datos del test:", {
      role: req.user.role,
      peopleRef: req.user.peopleRef,
      companyRef: req.user.companyRef,
      assignedUser,
      assignedCompany,
      bodyUser: user,
    });

    const newTest = new Tests(testData);
    const savedTest = await newTest.save();

    console.log(
      `Test creado con ID: ${savedTest._id} para usuario: ${savedTest.user}`
    );

    return res.status(201).json(savedTest);
  } catch (error) {
    console.error(" Error creating test:", error);
    res.status(500).json({
      message: "Error interno al crear test",
      error: error.message,
    });
  }
};

/**
 * Actualiza un test por su ID
 * La validación de acceso es manejada por el middleware validateAccess
 */
export const updateTest = async (req, res) => {
  try {
    const { id } = req.params;

    // No permitir cambiar el usuario o empresa del test
    const updateData = { ...req.body };
    delete updateData.user;
    delete updateData.company;

    const test = await Tests.findById(id);

    if (!test) {
      return res.status(404).json({ message: "Test no encontrado" });
    }

    test.set(updateData);
    const updatedTest = await test.save();

    console.log(`Test actualizado: ${id}`);

    res.status(200).json(updatedTest);
  } catch (error) {
    console.error("Error updating test:", error);
    res.status(500).json({
      message: "Error interno al actualizar test",
      error: error.message,
    });
  }
};

/**
 * Elimina un test por su ID
 * La validación de acceso es manejada por el middleware validateAccess
 */
export const deleteTest = async (req, res) => {
  try {
    const { id } = req.params;

    const test = await Tests.findById(id);
    if (!test) {
      return res.status(404).json({ message: "Test no encontrado" });
    }

    await Tests.deleteOne({ _id: id });

    console.log(`🗑️ Test eliminado: ${id}`);

    return res.status(200).json({ message: "Test eliminado exitosamente" });
  } catch (err) {
    console.error("Tests delete error:", err);
    res
      .status(500)
      .json({ message: "Error interno al eliminar test", error: err.message });
  }
};
