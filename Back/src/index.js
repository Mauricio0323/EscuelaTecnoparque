/**
 * @file index.js
 * @description Punto de entrada principal para la aplicación backend. Conecta a la base de datos, crea un usuario administrador por defecto (si no existe) e inicia el servidor.
 */
import app from "./app.js";
import { connectDB } from "./db.js";
import { createDefaultUser } from "./libs/createDefaultUser.js";
import { PORT, HOST } from "./config.js";

/**
 * Función principal asíncrona para inicializar la aplicación.
 * @async
 * @function main
 */
async function main() {
  try {
    // Conecta a la base de datos MongoDB.
    await connectDB();

    // Crea un usuario administrador por defecto si no existe en la base de datos.
    await createDefaultUser();

    // Inicia el servidor Express en el puerto configurado.
    const server = app.listen(PORT, HOST, () => {
      console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
      console.log(`Fecha de inicio: ${new Date().toLocaleString("es-CO")}`);
    });
    server.on("error", (error) => {
      console.error(error.code === "EADDRINUSE"
        ? `El puerto ${PORT} ya está ocupado. Detén la otra API o cambia PORT y VITE_API_URL.`
        : `No se pudo iniciar el servidor: ${error.message}`);
      process.exit(1);
    });
  } catch (error) {
    console.error("Error al iniciar la aplicación:", error.message);
    process.exit(1);
  }
}

// Ejecuta la función principal para iniciar la aplicación.
main();
