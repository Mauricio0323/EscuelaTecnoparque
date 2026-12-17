// Importa el modelo de People para interactuar con la base de datos de personas
import People from "../models/people.models.js";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";

// Función para manejar errores y devolver un objeto estándar
const errorHandler = (error) => {
  let message = "";
  let status = 500;

  if (error.name === "CastError") {
    message = `Invalid ${error.path}: ${error.value}`;
    status = 400;
  } else if (error.name === "ValidationError") {
    message = Object.values(error.errors)
      .map((err) => err.message)
      .join(", ");
    status = 400;
  } else {
    message = error.message || "Internal Server Error";
  }

  return { status, message };
};

/**
 * Obtiene todas las personas filtradas automáticamente por rol
 * - Admin: ve todas las personas
 * - ConsultorEmpresa: ve personas de su empresa
 * - Empleado: ve solo su propio perfil
 * Los filtros son aplicados por el middleware applyRoleFilters
 */
export const getPeoples = async (req, res) => {
  try {
    // Usar filtros aplicados por el middleware applyRoleFilters
    const filters = req.filters || {};

    // Combinar con query params adicionales si existen
    const finalFilters = { ...(req.query || {}), ...filters };

    const result = await People.find(finalFilters)
      .populate("company", "name headquarters")
      .exec();

    return res.status(200).json(result);
  } catch (err) {
    console.error("Error al obtener personas:", err);
    res.status(500).json({ message: err.message, entity: "People" });
  }
};

/**
 * Crea una nueva persona y su usuario asociado
 * Solo admin puede crear personas
 */
export const createPeople = async (req, res) => {
  try {
    const { docnumber, email, company } = req.body;

    // Validaciones de unicidad
    const existingDocNumber = await People.findOne({ docnumber });
    if (existingDocNumber) {
      return res
        .status(400)
        .json({ error: `Número de cédula '${docnumber}' ya existe` });
    }

    const existingEmail = await People.findOne({ email });
    if (existingEmail) {
      return res
        .status(400)
        .json({ error: `Correo electrónico '${email}' ya existe` });
    }

    // Crear persona
    const newPerson = new People(req.body);
    const savedPerson = await newPerson.save();
    await savedPerson.populate("company", "name headquarters");

    // Crear usuario asociado
    const hashedPassword = await bcrypt.hash(docnumber, 10); // contraseña inicial = cédula
    const normalizedName = savedPerson.names
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");

    const newUser = new User({
      username: normalizedName,
      email,
      password: hashedPassword,
      role: "empleado",
      companyRef: company,
      peopleRef: savedPerson._id,
      defaultPasswordSet: true,
    });

    await newUser.save();

    console.log(`Persona y usuario creados: ${savedPerson.names} (${email})`);

    // Responder con ambos
    return res.status(201).json({
      message: "Persona y usuario creados exitosamente",
      person: savedPerson,
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (error) {
    console.error("Error creando persona:", error);
    return res.status(500).json({ error: "Error al crear persona" });
  }
};

/**
 * Obtiene una persona específica por su ID
 * La validación de acceso es manejada por el middleware validateAccess
 */
export const getPeople = async (req, res) => {
  try {
    const { id } = req.params;

    // El middleware validateAccess ya validó el acceso, solo buscar
    const result = await People.findById(id).populate(
      "company",
      "name headquarters"
    );

    if (!result) {
      return res.status(404).json({ message: "Persona no encontrada" });
    }

    return res.status(200).json(result);
  } catch (err) {
    console.error("Error al obtener persona:", err);
    const { status, message } = errorHandler(err);
    res.status(status).json({ message, entity: "People" });
  }
};

/**
 * Elimina una persona por su ID
 * Solo admin puede eliminar personas
 */
export const deletePeople = async (req, res) => {
  try {
    const { id } = req.params;

    // Buscar la persona antes de eliminar
    const person = await People.findById(id);
    if (!person) {
      return res.status(404).json({ message: "Persona no encontrada" });
    }

    // Eliminar usuario asociado si existe
    await User.deleteOne({ peopleRef: id });

    // Eliminar persona
    await People.deleteOne({ _id: id });

    console.log(`🗑️ Persona eliminada: ${person.names} (ID: ${id})`);

    return res.status(200).json({
      message: "Persona y usuario asociado eliminados exitosamente",
    });
  } catch (err) {
    console.error("Error al eliminar persona:", err);
    const { status, message } = errorHandler(err);
    res.status(status).json({ message, entity: "People" });
  }
};

/**
 * Actualiza una persona por su ID
 * La validación de acceso es manejada por el middleware validateAccess
 */
export const updatePeople = async (req, res) => {
  try {
    const { id } = req.params;

    // No permitir cambiar la empresa
    const updateData = { ...req.body };
    delete updateData.company;

    const result = await People.findOneAndUpdate({ _id: id }, updateData, {
      new: true,
    }).populate("company", "name headquarters");

    if (!result) {
      return res.status(404).json({ message: "Persona no encontrada" });
    }

    console.log(`Persona actualizada: ${result.names} (ID: ${id})`);

    return res.status(200).json(result);
  } catch (err) {
    console.error("Error al actualizar persona:", err);
    const { status, message } = errorHandler(err);
    res.status(status).json({ message, entity: "People" });
  }
};

/**
 * Obtiene una persona por su número de documento
 * Solo admin y consultorEmpresa (de la misma empresa) pueden buscar
 */
export const getPeopleByDocNumber = async (req, res) => {
  try {
    const { docNumber } = req.params;
    const { role, companyRef } = req.user;

    // Construir filtros según el rol
    let filters = { docnumber: docNumber };

    // ConsultorEmpresa solo puede buscar en su empresa
    if (role === "consultorEmpresa") {
      filters.company = companyRef;
    }
    // Admin puede buscar en todas las empresas

    const result = await People.findOne(filters)
      .populate("company", "name headquarters")
      .exec();

    if (!result) {
      return res.status(404).json({ message: "Persona no encontrada" });
    }

    return res.status(200).json(result);
  } catch (err) {
    console.error("Error al buscar persona por documento:", err);
    const { status, message } = errorHandler(err);
    res.status(status).json({ message, entity: "People" });
  }
};

/**
 * Obtiene una persona por su correo electrónico
 * Función auxiliar para validaciones internas
 */
export const getPeopleByEmail = async (req, res) => {
  try {
    const { email } = req.params;
    const result = await People.findOne({ email: email });

    if (!result) {
      return res.status(404).json({ message: "Persona no encontrada" });
    }

    return res.status(200).json(result);
  } catch (err) {
    console.error("Error al obtener persona por correo electrónico:", err);
    return res
      .status(500)
      .json({ message: "Error al validar el correo electrónico." });
  }
};
