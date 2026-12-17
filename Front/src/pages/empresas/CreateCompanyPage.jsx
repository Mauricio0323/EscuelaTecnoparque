import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCompanies } from "../../context/CompanyContext";
import * as Yup from "yup";
import { toast } from "react-toastify";

function CreateCompanyPage() {
  const { createCompany, companies } = useCompanies();
  const navigate = useNavigate();

  const [company, setCompany] = useState({
    name: "",
    contactEmail: "",
    contactPhone: "",
    address: "",
    description: "",
    headquarters: "",
  });

  const [errors, setErrors] = useState({});
  const [validationError, setValidationError] = useState("");
  const [loading, setLoading] = useState(false);

  // Schema de validación con Yup
  const companySchema = Yup.object().shape({
    name: Yup.string()
      .required("El nombre de la empresa es obligatorio")
      .min(3, "El nombre debe tener al menos 3 caracteres")
      .max(100, "El nombre no puede exceder 100 caracteres")
      .matches(
        /^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\s&.-]+$/,
        "El nombre solo puede contener letras, números y caracteres especiales básicos"
      ),

    headquarters: Yup.string()
      .required("La sede es obligatoria")
      .min(3, "La sede debe tener al menos 3 caracteres")
      .max(100, "La sede no puede exceder 100 caracteres"),

    contactEmail: Yup.string()
      .required("El correo electrónico es obligatorio")
      .email("Ingresa un correo electrónico válido")
      .max(100, "El correo no puede exceder 100 caracteres"),

    contactPhone: Yup.string()
      .matches(
        /^[0-9]{10}$/,
        "El teléfono debe contener exactamente 10 dígitos"
      )
      .length(10, "El teléfono debe tener 10 dígitos"),

    address: Yup.string().max(
      200,
      "La dirección no puede exceder 200 caracteres"
    ),

    description: Yup.string().max(
      500,
      "La descripción no puede exceder 500 caracteres"
    ),
  });

  const handleChange = async (e) => {
    const { name, value } = e.target;
    setCompany({ ...company, [name]: value });

    // Validar campo individual
    try {
      await Yup.reach(companySchema, name).validate(value);
      setErrors({ ...errors, [name]: "" });
    } catch (err) {
      setErrors({ ...errors, [name]: err.message });
    }
  };

  useEffect(() => {
    // Validar duplicados solo si los campos requeridos están completos y sin errores
    if (
      company.name &&
      company.headquarters &&
      !errors.name &&
      !errors.headquarters
    ) {
      const isDuplicate = companies.some(
        (existingCompany) =>
          existingCompany.name.toLowerCase() === company.name.toLowerCase() &&
          existingCompany.headquarters.toLowerCase() ===
            company.headquarters.toLowerCase()
      );
      if (isDuplicate) {
        toast.error("Ya existe una empresa con este nombre y sede.");
        setValidationError("Ya existe una empresa con este nombre y sede.");
      } else {
        setValidationError("");
      }
    } else {
      setValidationError("");
    }
  }, [
    company.name,
    company.headquarters,
    companies,
    errors.name,
    errors.headquarters,
  ]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Validar todo el formulario
      await companySchema.validate(company, { abortEarly: false });

      // Verificar duplicados
      if (validationError) {
        return;
      }

      setLoading(true);

      await createCompany(company);
      toast.success("Empresa creada exitosamente.");
      navigate("/companiesPage");
    } catch (err) {
      if (err.name === "ValidationError") {
        // Errores de validación de Yup
        const validationErrors = {};
        err.inner.forEach((error) => {
          validationErrors[error.path] = error.message;
        });
        setErrors(validationErrors);
      } else if (err.response?.status === 403) {
        toast.error("No tienes permisos para registrar empresas.");
        setErrors({ submit: "No tienes permisos para registrar empresas." });
      } else {
        const errorMessage =
          err.response?.data?.message ||
          "Error al registrar la empresa. Intenta de nuevo.";
        setErrors({ submit: errorMessage });
        toast.error(errorMessage);
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 py-8">
      <div className="bg-blueSena w-full max-w-2xl p-10 rounded-md shadow-lg mt-10">
        <h1 className="text-2xl font-bold text-white text-center mb-6">
          Registrar Nueva Empresa
        </h1>

        {errors.submit && (
          <div className="bg-red-100 text-red-600 p-2 mb-4 rounded">
            {errors.submit}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Campo: Nombre */}
          <div className="w-11/12 mx-auto">
            <label className="block text-sm font-medium text-white mb-2">
              Nombre de la empresa <span className="text-red-300">*</span>
            </label>
            <input
              type="text"
              name="name"
              placeholder="Nombre de la empresa"
              value={company.name}
              onChange={handleChange}
              className={`w-full p-2 rounded-md bg-white text-black outline-none placeholder-gray-400 ${
                errors.name ? "border-2 border-red-500" : ""
              }`}
            />
            {errors.name && (
              <p className="text-red-300 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          {/* Campo: Sede */}
          <div className="w-11/12 mx-auto">
            <label className="block text-sm font-medium text-white mb-2">
              Sede <span className="text-red-300">*</span>
            </label>
            <input
              type="text"
              name="headquarters"
              placeholder="Sede de la empresa"
              value={company.headquarters}
              onChange={handleChange}
              className={`w-full p-2 rounded-md bg-white text-black outline-none placeholder-gray-400 ${
                errors.headquarters ? "border-2 border-red-500" : ""
              }`}
            />
            {errors.headquarters && (
              <p className="text-red-300 text-sm mt-1">{errors.headquarters}</p>
            )}
          </div>

          {/* Mostrar error de validación de duplicados */}
          {validationError && (
            <div className="w-11/12 mx-auto">
              <div className="bg-red-100 text-red-600 p-2 rounded text-sm">
                {validationError}
              </div>
            </div>
          )}

          {/* Campo: Email */}
          <div className="w-11/12 mx-auto">
            <label className="block text-sm font-medium text-white mb-2">
              Correo Electrónico <span className="text-red-300">*</span>
            </label>
            <input
              type="email"
              name="contactEmail"
              placeholder="correo@ejemplo.com"
              value={company.contactEmail}
              onChange={handleChange}
              className={`w-full p-2 rounded-md bg-white text-black outline-none placeholder-gray-400 ${
                errors.contactEmail ? "border-2 border-red-500" : ""
              }`}
            />
            {errors.contactEmail && (
              <p className="text-red-300 text-sm mt-1">{errors.contactEmail}</p>
            )}
          </div>

          {/* Campo: Teléfono */}
          <div className="w-11/12 mx-auto">
            <label className="block text-sm font-medium text-white mb-2">
              Teléfono
            </label>
            <input
              type="text"
              name="contactPhone"
              placeholder="3001234567"
              value={company.contactPhone}
              onChange={handleChange}
              maxLength="10"
              className={`w-full p-2 rounded-md bg-white text-black outline-none placeholder-gray-400 ${
                errors.contactPhone ? "border-2 border-red-500" : ""
              }`}
            />
            {errors.contactPhone && (
              <p className="text-red-300 text-sm mt-1">{errors.contactPhone}</p>
            )}
          </div>

          {/* Campo: Dirección */}
          <div className="w-11/12 mx-auto">
            <label className="block text-sm font-medium text-white mb-2">
              Dirección
            </label>
            <input
              type="text"
              name="address"
              placeholder="Calle 123 #45-67"
              value={company.address}
              onChange={handleChange}
              className={`w-full p-2 rounded-md bg-white text-black outline-none placeholder-gray-400 ${
                errors.address ? "border-2 border-red-500" : ""
              }`}
            />
            {errors.address && (
              <p className="text-red-300 text-sm mt-1">{errors.address}</p>
            )}
          </div>

          {/* Campo: Descripción */}
          <div className="w-11/12 mx-auto">
            <label className="block text-sm font-medium text-white mb-2">
              Descripción
            </label>
            <textarea
              name="description"
              placeholder="Descripción de la empresa"
              value={company.description}
              onChange={handleChange}
              rows="3"
              className={`w-full p-2 rounded-md bg-white text-black outline-none placeholder-gray-400 resize-none ${
                errors.description ? "border-2 border-red-500" : ""
              }`}
            />
            {errors.description && (
              <p className="text-red-300 text-sm mt-1">{errors.description}</p>
            )}
          </div>

          {/* Botón */}
          <div className="flex justify-center mt-4">
            <button
              type="submit"
              disabled={loading || validationError}
              className={`bg-ester text-white py-2 px-6 rounded-md ${
                loading || validationError
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-opacity-90"
              }`}
            >
              {loading ? "Registrando..." : "Registrar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateCompanyPage;
