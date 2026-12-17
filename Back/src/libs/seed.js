import mongoose from "mongoose";
import { connectDB } from "../db.js";
import Professions from "../models/professions.model.js";

// Datos de profesiones con los campos vinculados a las pruebas
const PROFESSIONS_DATA = [
  {
    name: "Cirujano",
    description: "Profesional médico que realiza intervenciones quirúrgicas.",
    linked_skills: [{ test_field: "minnesota" }, { test_field: "fingers" }],
  },
  {
    name: "Operario de maquinaria",
    description:
      "Persona encargada de manejar equipos y maquinaria industrial.",
    linked_skills: [{ test_field: "minnesota" }],
  },
  {
    name: "Técnico dental",
    description:
      "Especialista en la fabricación y reparación de prótesis dentales.",
    linked_skills: [{ test_field: "minnesota" }],
  },
  {
    name: "Joyero",
    description: "Artesano que diseña, fabrica y repara joyas.",
    linked_skills: [{ test_field: "minnesota" }],
  },
  {
    name: "Relojero",
    description:
      "Técnico especializado en el mantenimiento y reparación de relojes.",
    linked_skills: [{ test_field: "purdue" }],
  },
  {
    name: "Ensamblador electrónico",
    description: "Trabajador que monta componentes electrónicos en equipos.",
    linked_skills: [{ test_field: "purdue" }],
  },
  {
    name: "Técnico de laboratorio",
    description:
      "Profesional que realiza análisis y pruebas en un laboratorio.",
    linked_skills: [{ test_field: "purdue" }],
  },
  {
    name: "Artesano",
    description: "Maestro que crea objetos decorativos o funcionales a mano.",
    linked_skills: [{ test_field: "purdue" }],
  },
  {
    name: "Gerente de proyectos",
    description:
      "Líder que planifica, ejecuta y supervisa proyectos para alcanzar metas.",
    linked_skills: [{ test_field: "activityJ" }],
  },
  {
    name: "Abogado",
    description: "Profesional del derecho que defiende y representa clientes.",
    linked_skills: [{ test_field: "activityJ" }],
  },
  {
    name: "Psicólogo",
    description:
      "Especialista en el estudio de la mente y el comportamiento humano.",
    linked_skills: [{ test_field: "activityJ" }],
  },
  {
    name: "Docente",
    description: "Educador que guía el aprendizaje de estudiantes.",
    linked_skills: [{ test_field: "activityJ" }],
  },
  {
    name: "Neurocirujano",
    description: "Cirujano especializado en el sistema nervioso.",
    linked_skills: [{ test_field: "wireGame" }],
  },
  {
    name: "Técnico en electrónica",
    description:
      "Profesional que diagnostica y repara fallos en equipos electrónicos.",
    linked_skills: [{ test_field: "wireGame" }],
  },
  {
    name: "Dentista",
    description:
      "Especialista en el diagnóstico y tratamiento de enfermedades bucales.",
    linked_skills: [{ test_field: "wireGame" }],
  },
  {
    name: "Diseñador de circuitos",
    description:
      "Ingeniero que crea y optimiza el diseño de circuitos electrónicos.",
    linked_skills: [{ test_field: "wireGame" }],
  },
  {
    name: "Ilustrador",
    description:
      "Artista que crea imágenes para libros, revistas, anuncios, etc.",
    linked_skills: [{ test_field: "stars" }],
  },
  {
    name: "Diseñador gráfico",
    description:
      "Profesional que crea conceptos visuales para comunicar ideas.",
    linked_skills: [{ test_field: "stars" }],
  },
  {
    name: "Técnico en prótesis",
    description:
      "Especialista en la fabricación de prótesis y dispositivos ortopédicos.",
    linked_skills: [{ test_field: "stars" }],
  },
  {
    name: "Calígrafo",
    description:
      "Artista especializado en la escritura a mano con estilo y belleza.",
    linked_skills: [{ test_field: "stars" }],
  },
  {
    name: "Piloto",
    description: "Persona que controla una aeronave.",
    linked_skills: [{ test_field: "reaction" }],
  },
  {
    name: "Deportista profesional",
    description:
      "Persona que se dedica al deporte como su principal actividad económica.",
    linked_skills: [{ test_field: "reaction" }],
  },
  {
    name: "Bombero",
    description:
      "Trabajador de emergencia que combate incendios y rescata personas.",
    linked_skills: [{ test_field: "reaction" }],
  },
  {
    name: "Guardia de seguridad",
    description:
      "Persona que protege bienes y personas de actividades ilícitas.",
    linked_skills: [{ test_field: "reaction" }],
  },
  {
    name: "Pianista",
    description: "Músico que interpreta obras con el piano.",
    linked_skills: [{ test_field: "fingers" }],
  },
  {
    name: "Técnico en relojería",
    description: "Profesional que repara y mantiene relojes de precisión.",
    linked_skills: [{ test_field: "fingers" }],
  },
  {
    name: "Terapeuta ocupacional",
    description:
      "Especialista que ayuda a personas con discapacidades a mejorar su calidad de vida.",
    linked_skills: [{ test_field: "fingers" }],
  },
  {
    name: "Diseñador de moda",
    description: "Artista que diseña prendas de vestir y accesorios.",
    linked_skills: [{ test_field: "ishihara" }],
  },
  {
    name: "Técnico en impresión",
    description:
      "Profesional que opera máquinas de impresión y se asegura de la calidad del color.",
    linked_skills: [{ test_field: "ishihara" }],
  },
  {
    name: "Inspector de calidad visual",
    description:
      "Persona que revisa productos para detectar defectos visibles.",
    linked_skills: [{ test_field: "ishihara" }],
  },
  {
    name: "Controlador aéreo",
    description: "Profesional que dirige y coordina el tráfico de aeronaves.",
    linked_skills: [{ test_field: "visualAcuity" }],
  },
  {
    name: "Conductor profesional",
    description:
      "Persona que opera vehículos de transporte de manera profesional.",
    linked_skills: [{ test_field: "visualAcuity" }],
  },
  {
    name: "Fotógrafo",
    description: "Artista que captura imágenes con una cámara fotográfica.",
    linked_skills: [{ test_field: "visualAcuity" }],
  },
  {
    name: "Vigilante",
    description: "Guardia que monitorea y protege un área o propiedad.",
    linked_skills: [{ test_field: "visualAcuity" }],
  },
  {
    name: "Analista financiero",
    description:
      "Profesional que evalúa inversiones y toma decisiones financieras.",
    linked_skills: [{ test_field: "lumosity" }],
  },
  {
    name: "Programador",
    description: "Persona que escribe código para crear software.",
    linked_skills: [{ test_field: "lumosity" }],
  },
  {
    name: "Estratega militar",
    description: "Oficial que planifica y dirige operaciones militares.",
    linked_skills: [{ test_field: "lumosity" }],
  },
  {
    name: "Ingeniero de sistemas",
    description: "Especialista en la optimización de sistemas y procesos.",
    linked_skills: [{ test_field: "lumosity" }],
  },
  {
    name: "Investigador",
    description:
      "Científico que realiza estudios para descubrir nuevos conocimientos.",
    linked_skills: [{ test_field: "lumosity" }],
  },
  {
    name: "Traductor simultáneo",
    description:
      "Profesional que traduce en tiempo real en eventos o conferencias.",
    linked_skills: [{ test_field: "lumosity" }],
  },
  {
    name: "Psicopedagogo",
    description:
      "Especialista que ayuda a estudiantes con dificultades de aprendizaje.",
    linked_skills: [{ test_field: "lumosity" }],
  },
  {
    name: "Arquitecto",
    description:
      "Diseñador que planifica y supervisa la construcción de edificios.",
    linked_skills: [{ test_field: "lumosity" }],
  },
  {
    name: "Urbanista",
    description:
      "Planificador que diseña y organiza el desarrollo de ciudades.",
    linked_skills: [{ test_field: "lumosity" }],
  },
  {
    name: "Ingeniero civil",
    description: "Profesional que diseña y construye obras de infraestructura.",
    linked_skills: [{ test_field: "lumosity" }],
  },
  {
    name: "Diseñador industrial",
    description: "Especialista que crea productos estéticos y funcionales.",
    linked_skills: [{ test_field: "lumosity" }],
  },
];

/**
 * Función para poblar la base de datos con las profesiones predefinidas.
 */
const seedProfessions = async () => {
  try {
    await connectDB();

    // Elimina todas las profesiones existentes para evitar duplicados
    await Professions.deleteMany({});
    console.log("Profesiones existentes eliminadas.");

    // Inserta los nuevos datos de profesiones
    await Professions.insertMany(PROFESSIONS_DATA);
    console.log("Datos de profesiones insertados exitosamente.");

    // Cierra la conexión a la base de datos
    await mongoose.connection.close();
  } catch (error) {
    console.error("Error al poblar la base de datos:", error.message);
    process.exit(1);
  }
};

seedProfessions();
