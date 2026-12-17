import mongoose from "mongoose";
import { applyNormalizations } from "../libs/applyNormalizations.js";

// Reutilizable: intentos con total
const attemptsSchema = new mongoose.Schema(
  {
    attempt1: Number,
    attempt2: Number,
    total: Number,
    scale: String,
    normalized: Number,
    rawNormalized: Number,
  },
  { _id: false }
);

// Reutilizable: valor simple
const simpleResultSchema = new mongoose.Schema(
  {
    value: Number,
    scale: String,
    normalized: Number,
    rawNormalized: Number,
  },
  { _id: false }
);

// Subschemas de pruebas
const minnesotaSchema = new mongoose.Schema(
  {
    placement: attemptsSchema,
    rotation: attemptsSchema,
    displacement: attemptsSchema,
    totalAverage: { type: Number, default: 0 },
  },
  { _id: false }
);

const purdueSchema = new mongoose.Schema(
  {
    dominantHand: simpleResultSchema,
    nonDominantHand: simpleResultSchema,
    bothHands: simpleResultSchema,
    assembly: simpleResultSchema,
    totalAverage: { type: Number, default: 0 },
  },
  { _id: false }
);

const starsSchema = new mongoose.Schema(
  {
    time: simpleResultSchema,
    errorResults: simpleResultSchema,
  },
  { _id: false }
);

const wireGameSchema = new mongoose.Schema(
  {
    time: Number,
    errorsCount: Number,
    scale: String,
    normalized: Number,
    rawNormalized: Number,
  },
  { _id: false }
);

const ishiharaSchema = new mongoose.Schema(
  {
    normalVision: { type: Number, min: 0, max: 100 },
    protanopia: { type: Number, min: 0, max: 100 },
    deuteranopia: { type: Number, min: 0, max: 100 },
    totalColorBlindness: { type: Number, min: 0, max: 100 },
    totalAverage: { type: Number, default: 0 },
  },
  { _id: false }
);

const lumositySchema = new mongoose.Schema(
  {
    train: simpleResultSchema,
    seaMemory: simpleResultSchema,
    birds: simpleResultSchema,
    totalAverage: { type: Number, default: 0 },
  },
  { _id: false }
);

const visualAcuitySchema = new mongoose.Schema(
  {
    value: String,
    category: String,
  },
  { _id: false }
);

const activityJSchema = new mongoose.Schema(
  {
    value: Number,
    scale: String,
    normalized: Number,
    rawNormalized: Number,
  },
  { _id: false }
);

const fingersSchema = new mongoose.Schema(
  {
    time: Number,
    scale: String,
    normalized: Number,
    rawNormalized: Number,
  },
  { _id: false }
);

const reactionSchema = attemptsSchema;

// --- Esquema Principal ---
const testsSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "People" },
    date: { type: Date, required: true },
    docnumber: { type: String, default: "" },
    names: { type: String, default: "" },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
    },
    dominanthand: { type: String, default: "" },

    observaciones: {
      type: String,
      trim: true,
      default: "",
    },

    minnesota: minnesotaSchema,
    purdue: purdueSchema,
    stars: starsSchema,
    wireGame: wireGameSchema,
    ishihara: ishiharaSchema,
    lumosity: lumositySchema,
    visualAcuity: visualAcuitySchema,
    activityJ: activityJSchema,
    fingers: fingersSchema,
    reaction: reactionSchema,

    recommendedProfessions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Professions",
      },
    ],

    globalScore: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// Hook: aplicar normalización automáticamente
testsSchema.pre("save", function (next) {
  applyNormalizations(this);
  next();
});

export default mongoose.model("Tests", testsSchema);
