// Importa el modelo de empresa y usuario

import Company from "../models/company.model.js";

import User from "../models/user.model.js";

export const getAllCompanies = async (req, res) => {
  try {
    const companies = await Company.find({ isValidated: true })
      .populate("adminRef", "username email")
      .sort({ createdAt: -1 })
      .lean();

    const formatted = companies.map((c) => ({
      ...c,
      _id: c._id.toString(),
      adminRef: c.adminRef
        ? {
            ...c.adminRef,
            _id: c.adminRef._id.toString(),
          }
        : null,
    }));

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCompany = async (req, res) => {
  const { id } = req.params;

  try {
    let query = { _id: id };

    if (req.user.role === "consultorEmpresa") {
      if (req.user.companyRef.toString() !== id) {
        return res.status(403).json({ message: "Acceso denegado" });
      }
    } else if (req.user.role === "empleado") {
      return res.status(403).json({ message: "Acceso denegado" });
    }

    const company = await Company.findOne(query).populate(
      "adminRef",

      "username email"
    );

    if (!company) {
      return res.status(404).json({ message: "Empresa no encontrada" });
    }

    res.json(company);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateCompany = async (req, res) => {
  const { id } = req.params;

  const {
    name,

    description,

    contactEmail,

    contactPhone,

    address,

    headquarters,
  } = req.body;

  try {
    if (req.user.role === "consultorEmpresa") {
      if (req.user.companyRef.toString() !== id) {
        return res

          .status(403)

          .json({ message: "Solo puede actualizar su propia empresa" });
      }
    } else if (req.user.role === "empleado") {
      return res.status(403).json({ message: "Acceso denegado" });
    }
    const company = await Company.findById(id);

    if (!company) {
      return res.status(404).json({ message: "Empresa no encontrada" });
    }

    if (
      (name && name !== company.name) ||
      (headquarters && headquarters !== company.headquarters)
    ) {
      const existing = await Company.findOne({
        name: name || company.name,

        headquarters: headquarters || company.headquarters,

        _id: { $ne: id },
      });

      if (existing) {
        return res

          .status(400)

          .json({
            message: "Ya existe una empresa con este mismo nombre y sede",
          });
      }
    }

    if (name) company.name = name;

    if (description !== undefined) company.description = description;

    if (contactEmail) company.contactEmail = contactEmail;

    if (contactPhone !== undefined) company.contactPhone = contactPhone;

    if (address !== undefined) company.address = address;

    if (headquarters !== undefined) company.headquarters = headquarters;

    const updatedCompany = await company.save();

    return res.json({
      message: "Empresa actualizada exitosamente",

      company: updatedCompany,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res

        .status(400)

        .json({
          message: "El nombre de la empresa o el email de contacto ya existe",
        });
    }

    console.error("Error en updateCompany:", error);

    return res.status(500).json({ message: "Error interno en el servidor" });
  }
};

export const getCompanyStats = async (req, res) => {
  try {
    const totalCompanies = await Company.countDocuments();

    const totalEmployees = await User.countDocuments({
      role: { $in: ["empleado", "consultorEmpresa"] },
    });

    const usersByCompany = await User.aggregate([
      {
        $match: { role: { $in: ["empleado", "consultorEmpresa"] } },
      },

      {
        $group: {
          _id: { companyRef: "$companyRef", role: "$role" },

          userCount: { $sum: 1 },
        },
      },

      {
        $lookup: {
          from: "companies",

          localField: "_id.companyRef",

          foreignField: "_id",

          as: "company",
        },
      },

      { $unwind: "$company" },

      {
        $project: {
          companyName: "$company.name",

          role: "$_id.role",

          userCount: 1,
        },
      },

      { $sort: { companyName: 1, role: 1 } },
    ]);

    res.json({
      totalCompanies,

      totalEmployees,

      usersByCompany,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Crear empresa directamente (Solo Admin)

export const createCompany = async (req, res) => {
  const {
    name,

    description,

    contactEmail,

    contactPhone,

    address,

    headquarters,
  } = req.body;

  try {
    // 1. Verificar si ya existe una empresa con el mismo nombre y sede o el mismo email de contacto

    const existingCompany = await Company.findOne({
      $or: [{ name, headquarters }, { contactEmail }],
    });

    if (existingCompany) {
      return res.status(400).json({
        message:
          "Ya existe una empresa con el mismo nombre y sede, o con ese email de contacto",
      });
    } // 2. Crear empresa ya validada

    const newCompany = new Company({
      name,

      description,

      contactEmail,

      contactPhone,

      address,

      headquarters,

      companyAccessCode: await Company.generateUniqueAccessCode(),

      isValidated: true, // ya queda activa

      adminRef: req.user.id,
    });

    const companySaved = await newCompany.save();

    res.status(201).json({
      message: "Empresa creada exitosamente",

      company: {
        id: companySaved._id,

        name: companySaved.name,

        contactEmail: companySaved.contactEmail,

        companyAccessCode: companySaved.companyAccessCode,

        isValidated: companySaved.isValidated,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
