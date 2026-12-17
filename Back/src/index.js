import app from './app.js';
import { connectDB } from './db.js';
import { PORT } from './config.js';

try {
    await connectDB();
    const server = app.listen(PORT, () => {
        console.log(`API disponible en http://localhost:${PORT}/api`);
    });
    server.on('error', (error) => {
        console.error('No se pudo iniciar la API:', error.message);
        process.exit(1);
    });
} catch (error) {
    console.error('No se pudo conectar a MongoDB. Revisa el servicio y MONGODB_URI.');
    console.error(error.message);
    process.exit(1);
}
