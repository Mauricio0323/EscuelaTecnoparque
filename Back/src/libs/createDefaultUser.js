import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import {
  BOOTSTRAP_ADMIN_EMAIL,
  BOOTSTRAP_ADMIN_USERNAME,
  BOOTSTRAP_ADMIN_PASSWORD,
} from "../config.js";

// Creación inicial opcional: nunca cambia usuarios ni contraseñas existentes.
export async function createDefaultUser() {
  if (!BOOTSTRAP_ADMIN_EMAIL || !BOOTSTRAP_ADMIN_PASSWORD) return;

  const existingUser = await User.findOne({ email: BOOTSTRAP_ADMIN_EMAIL });
  if (existingUser) {
    if (existingUser.role !== "admin") {
      throw new Error("El correo de BOOTSTRAP_ADMIN_EMAIL ya pertenece a un usuario sin rol administrador.");
    }
    console.log("El administrador inicial ya existe; se conserva su contraseña.");
    return;
  }

  await User.create({
    username: BOOTSTRAP_ADMIN_USERNAME,
    email: BOOTSTRAP_ADMIN_EMAIL,
    password: await bcrypt.hash(BOOTSTRAP_ADMIN_PASSWORD, 12),
    role: "admin",
    defaultPasswordSet: true,
  });
  console.log("Administrador inicial creado.");
}
