import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCompanies } from "../../context/CompanyContext";
import { toast } from "react-toastify";
import * as Yup from "yup";

function CompanyEdit() {
  const { getCompany, updateCompany, companies } = useCompanies();
  const params = useParams();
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
  const [touched, setTouched] = useState({});
  const [validationError, setValidationError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [originalCompany, setOriginalCompany] = useState(null);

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

  // Cargar datos de la empresa
  useEffect(() => {
    async function loadCompany() {
      if (params.id) {
        setLoading(true);
        try {
          const companyData = await getCompany(params.id);
          if (companyData) {
            setCompany({
              name: companyData.name || "",
              contactEmail: companyData.contactEmail || "",
              contactPhone: companyData.contactPhone || "",
              address: companyData.address || "",
              description: companyData.description || "",
              headquarters: companyData.headquarters || "",
            });
            setOriginalCompany(companyData);
          }
        } catch (error) {
          console.error("Error al cargar la empresa:", error);
          const errorMessage =
            "Error al cargar los datos de la empresa. Intente de nuevo.";
          setErrors({ submit: errorMessage });
          toast.error(errorMessage);
        } finally {
          setLoading(false);
        }
      }
    }
    loadCompany();
  }, [params.id, getCompany]);

  const handleChange = async (e) => {
    const { name, value } = e.target;
    setCompany({ ...company, [name]: value });

    // Validar campo individual solo si ya fue tocado
    if (touched[name]) {
      try {
        await Yup.reach(companySchema, name).validate(value);
        setErrors({ ...errors, [name]: "" });
      } catch (err) {
        setErrors({ ...errors, [name]: err.message });
      }
    }
  };

  const handleBlur = async (e) => {
    const { name, value } = e.target;
    setTouched({ ...touched, [name]: true });

    // Validar campo al salir del input
    try {
      await Yup.reach(companySchema, name).validate(value);
      setErrors({ ...errors, [name]: "" });
    } catch (err) {
      setErrors({ ...errors, [name]: err.message });
    }
  };

  useEffect(() => {
    // Validar duplicados solo si los campos requeridos están completos y sin errores
    // Y solo si el nombre o sede cambiaron respecto a los valores originales
    if (
      company.name &&
      company.headquarters &&
      !errors.name &&
      !errors.headquarters &&
      originalCompany
    ) {
      // Si no cambió el nombre y la sede, no validar duplicados
      if (
        company.name.toLowerCase() === originalCompany.name.toLowerCase() &&
        company.headquarters.toLowerCase() ===
          originalCompany.headquarters.toLowerCase()
      ) {
        setValidationError("");
        return;
      }

      // Validar si existe otro con el mismo nombre y sede
      const isDuplicate = companies.some(
        (existingCompany) =>
          existingCompany._id !== params.id &&
          existingCompany.name.toLowerCase() === company.name.toLowerCase() &&
          existingCompany.headquarters.toLowerCase() ===
            company.headquarters.toLowerCase()
      );

      if (isDuplicate) {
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
    originalCompany,
    params.id,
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

      setSaving(true);

      await updateCompany(params.id, company);
      toast.success("Empresa actualizada con éxito.");
      navigate("/companiesPage");
    } catch (err) {
      if (err.name === "ValidationError") {
        // Errores de validación de Yup
        const validationErrors = {};
        err.inner.forEach((error) => {
          validationErrors[error.path] = error.message;
        });
        setErrors(validationErrors);
        // Marcar todos los campos como tocados para mostrar los errores
        const allTouched = {};
        Object.keys(company).forEach((key) => {
          allTouched[key] = true;
        });
        setTouched(allTouched);
      } else if (err.response?.status === 403) {
        setErrors({ submit: "No tienes permisos para editar empresas." });
        toast.error("No tienes permisos para editar empresas.");
      } else {
        const errorMessage =
          err.response?.data?.message ||
          "Error al actualizar la empresa. Intenta de nuevo.";
        setErrors({ submit: errorMessage });
        toast.error(errorMessage);
      }
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  // Muestra el estado de carga mientras se obtienen los datos
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <p className="text-center text-gray-600 text-lg">
          Cargando datos de la empresa...
        </p>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 py-8">
      <div className="bg-blueSena w-full max-w-2xl p-10 rounded-md shadow-lg mt-10">
        <h1 className="text-2xl font-bold text-white text-center mb-6">
          Editar Empresa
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
              onBlur={handleBlur}
              className={`w-full p-2 rounded-md bg-white text-black outline-none placeholder-gray-400 ${
                touched.name && errors.name ? "border-2 border-red-500" : ""
              }`}
            />
            {touched.name && errors.name && (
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
              onBlur={handleBlur}
              className={`w-full p-2 rounded-md bg-white text-black outline-none placeholder-gray-400 ${
                touched.headquarters && errors.headquarters
                  ? "border-2 border-red-500"
                  : ""
              }`}
            />
            {touched.headquarters && errors.headquarters && (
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
              onBlur={handleBlur}
              className={`w-full p-2 rounded-md bg-white text-black outline-none placeholder-gray-400 ${
                touched.contactEmail && errors.contactEmail
                  ? "border-2 border-red-500"
                  : ""
              }`}
            />
            {touched.contactEmail && errors.contactEmail && (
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
              onBlur={handleBlur}
              maxLength="10"
              className={`w-full p-2 rounded-md bg-white text-black outline-none placeholder-gray-400 ${
                touched.contactPhone && errors.contactPhone
                  ? "border-2 border-red-500"
                  : ""
              }`}
            />
            {touched.contactPhone && errors.contactPhone && (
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
              onBlur={handleBlur}
              className={`w-full p-2 rounded-md bg-white text-black outline-none placeholder-gray-400 ${
                touched.address && errors.address
                  ? "border-2 border-red-500"
                  : ""
              }`}
            />
            {touched.address && errors.address && (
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
              onBlur={handleBlur}
              rows="3"
              className={`w-full p-2 rounded-md bg-white text-black outline-none placeholder-gray-400 resize-none ${
                touched.description && errors.description
                  ? "border-2 border-red-500"
                  : ""
              }`}
            />
            {touched.description && errors.description && (
              <p className="text-red-300 text-sm mt-1">{errors.description}</p>
            )}
          </div>

          {/* Botón */}
          <div className="flex justify-center mt-4">
            <button
              type="submit"
              disabled={saving || validationError}
              className={`bg-ester text-white py-2 px-6 rounded-md ${
                saving || validationError
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-opacity-90"
              }`}
            >
              {saving ? "Guardando..." : "Guardar Cambios"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CompanyEdit;
