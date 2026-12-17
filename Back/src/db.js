/**
 * @file db.js
 * @description Archivo de configuración para la conexión a la base de datos MongoDB.
 */
import mongoose from "mongoose";
import { MONGO_URI } from "./config.js";

/**
 * Función asíncrona para establecer la conexión con la base de datos MongoDB.
 * @async
 * @function connectDB
 * @returns {Promise<void>}
 */
export const connectDB = async () => {
  try {
    // Intenta conectar a la base de datos MongoDB usando la URI del archivo de configuración
    await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 });
    console.log("Base de datos conectada exitosamente");
    console.log(`Base de datos: ${mongoose.connection.name}`);
  } catch (error) {
    // Si ocurre un error durante la conexión, lo registra en la consola.
    console.error("Error conectando a MongoDB:", error.message);
    // Termina el proceso de la aplicación si falla con un código de error (1).
    process.exit(1);
  }
};
