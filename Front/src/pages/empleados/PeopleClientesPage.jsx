import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect } from "react";
import * as yup from "yup";
import { useAuth } from "../../context/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import PropTypes from "prop-types";

// Schema de validación con Yup
const employeeSchema = yup.object().shape({
  names: yup
    .string()
    .required("El nombre completo es obligatorio")
    .max(100, "El nombre no puede exceder 100 caracteres")
    .matches(
      /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/,
      "El nombre solo puede contener letras y espacios"
    ),

  password: yup
    .string()
    .required("La contraseña es obligatoria")
    .min(6, "La contraseña debe tener al menos 6 caracteres")
    .max(50, "La contraseña no puede exceder 50 caracteres"),

  doctype: yup
    .string()
    .required("El tipo de documento es obligatorio")
    .oneOf(
      ["Cédula", "T. Identidad", "Cédula de Extranjería"],
      "Tipo de documento inválido"
    ),

  docnumber: yup
    .string()
    .required("El número de documento es obligatorio")
    .matches(/^\d+$/, "El número de documento debe contener solo números")
    .min(6, "El número de documento debe tener al menos 6 dígitos")
    .max(15, "El número de documento no puede exceder 15 dígitos"),

  birthdate: yup
    .date()
    .required("La fecha de nacimiento es obligatoria")
    .max(
      new Date(Date.now() - 10 * 365 * 24 * 60 * 60 * 1000),
      "Debe ser mayor de 10 años"
    )
    .min(
      new Date(Date.now() - 100 * 365 * 24 * 60 * 60 * 1000),
      "La edad máxima es 100 años"
    ),

  sex: yup
    .string()
    .required("El género es obligatorio")
    .oneOf(["Masculino", "Femenino", "No binario"], "Género inválido"),

  phone: yup
    .string()
    .required("El número de teléfono es obligatorio")
    .matches(/^\d{10}$/, "El teléfono debe tener exactamente 10 dígitos"),

  email: yup
    .string()
    .required("El correo electrónico es obligatorio")
    .email("Debe ser un correo electrónico válido")
    .max(100, "El correo no puede exceder 100 caracteres"),

  companytime: yup
    .number()
    .required("El tiempo en la compañía es obligatorio")
    .positive("El tiempo debe ser un número positivo")
    .integer("El tiempo debe ser un número entero"),

  academiclevel: yup
    .string()
    .required("El nivel educativo es obligatorio")
    .oneOf(
      [
        "Primaria",
        "Bachiller",
        "Técnico",
        "Tecnólogo",
        "Profesional",
        "Especialización",
        "Maestría",
        "Doctorado",
      ],
      "Nivel educativo inválido"
    ),

  graduationdate: yup
    .date()
    .required("La fecha de graduación es obligatoria")
    .test(
      "graduation-after-birth",
      "La graduación debe ser posterior al nacimiento",
      function (value) {
        const { birthdate } = this.parent;
        if (!birthdate || !value) return true;
        return new Date(value) > new Date(birthdate);
      }
    ),

  dominanthand: yup
    .string()
    .required("La mano dominante es obligatoria")
    .oneOf(["Derecha", "Izquierda", "Ambidiestra"], "Mano dominante inválida"),

  address: yup
    .string()
    .required("La dirección es obligatoria")
    .max(200, "La dirección no puede exceder 200 caracteres"),

  neighborhood: yup
    .string()
    .required("El barrio es obligatorio")
    .max(100, "El barrio no puede exceder 100 caracteres"),

  municipality: yup.string().required("El municipio es obligatorio"),
});

const FormField = ({ label, children, error }) => (
  <div>
    <label className="block text-white text-sm font-medium mb-1">
      {label} <span className="text-red-300">*</span>
    </label>
    {children}
    {error && <p className="text-red-300 text-xs mt-1">{error.message}</p>}
  </div>
);
FormField.propTypes = {
  label: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  error: PropTypes.shape({
    message: PropTypes.string.isRequired,
  }),
};

const PeopleClientePage = () => {
  const { registerEmployee } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Obtener el código del state
  const accessCode = location.state?.accessCode || "";
  const validated = location.state?.validated || false;

  // Verificación de seguridad: si no hay código o no está validado, redirigir
  useEffect(() => {
    if (!accessCode || !validated) {
      toast.warning("Debe validar un código de acceso primero");
      navigate("/acceso", { replace: true });
    }
  }, [accessCode, validated, navigate]);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: yupResolver(employeeSchema),
    defaultValues: {
      names: "",
      password: "",
      doctype: "",
      docnumber: "",
      birthdate: "",
      sex: "",
      phone: "",
      email: "",
      companytime: "",
      academiclevel: "",
      graduationdate: "",
      dominanthand: "",
      address: "",
      neighborhood: "",
      municipality: "",
    },
    mode: "onChange",
  });

  const onSubmit = async (data) => {
    try {
      const payload = {
        email: data.email,
        password: data.password,
        companyAccessCode: accessCode,
        peopleData: {
          names: data.names,
          email: data.email,
          doctype: data.doctype,
          docnumber: data.docnumber,
          birthdate: data.birthdate,
          sex: data.sex,
          phone: data.phone,
          companytime: data.companytime,
          academiclevel: data.academiclevel,
          graduationdate: data.graduationdate,
          dominanthand: data.dominanthand,
          address: data.address,
          neighborhood: data.neighborhood,
          municipality: data.municipality,
        },
      };

      const success = await registerEmployee(payload);

      if (success) {
        toast.success("Registro exitoso. Bienvenido al sistema.");
        reset();
        navigate("/");
      }
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Error al registrar el empleado";
      toast.error(errorMessage);
    }
  };

  return (
    <div className="flex items-center justify-center my-2 px-4">
      <div className="bg-ester max-w-2xl w-full p-6 md:p-10 rounded-md">
        <h1 className="text-white text-2xl font-bold mb-6 text-center">
          Registro de Empleado
        </h1>

        <form
          autoComplete="off"
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
        >
          {/* Código de acceso */}
          <FormField label="Código de Acceso de la Empresa">
            <input
              type="text"
              value={accessCode}
              readOnly
              className="w-full bg-gray-200 text-black px-4 py-2 rounded-md cursor-not-allowed"
            />
          </FormField>

          {/* Información Personal */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <FormField label="Nombre Completo" error={errors.names}>
                <Controller
                  name="names"
                  control={control}
                  render={({ field }) => (
                    <input
                      {...field}
                      onChange={(e) =>
                        field.onChange(e.target.value.toUpperCase())
                      }
                      className="w-full bg-white text-black px-4 py-2 rounded-md uppercase"
                      placeholder="NOMBRE COMPLETO"
                      disabled={isSubmitting}
                    />
                  )}
                />
              </FormField>
            </div>

            <FormField label="Contraseña" error={errors.password}>
              <Controller
                name="password"
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="password"
                    className="w-full bg-white text-black px-4 py-2 rounded-md"
                    placeholder="Ingrese una contraseña"
                    disabled={isSubmitting}
                    autoComplete="new-password"
                  />
                )}
              />
            </FormField>

            <FormField label="Mano Dominante" error={errors.dominanthand}>
              <Controller
                name="dominanthand"
                control={control}
                render={({ field }) => (
                  <select
                    {...field}
                    className="w-full bg-white text-black px-4 py-2 rounded-md"
                    disabled={isSubmitting}
                  >
                    <option value="">SELECCIONE MANO DOMINANTE</option>
                    <option value="Derecha">Derecha</option>
                    <option value="Izquierda">Izquierda</option>
                    <option value="Ambidiestra">Ambidiestra</option>
                  </select>
                )}
              />
            </FormField>

            <FormField label="Tipo de Documento" error={errors.doctype}>
              <Controller
                name="doctype"
                control={control}
                render={({ field }) => (
                  <select
                    {...field}
                    className="w-full bg-white text-black px-4 py-2 rounded-md"
                    disabled={isSubmitting}
                  >
                    <option value="">SELECCIONE TIPO DOCUMENTO</option>
                    <option value="Cédula">Cédula</option>
                    <option value="T. Identidad">T. Identidad</option>
                    <option value="Cédula de Extranjería">
                      Cédula de Extranjería
                    </option>
                  </select>
                )}
              />
            </FormField>

            <FormField label="Número de Documento" error={errors.docnumber}>
              <Controller
                name="docnumber"
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, "");
                      field.onChange(value);
                    }}
                    className="w-full bg-white text-black px-4 py-2 rounded-md"
                    placeholder="NUMERO DE DOCUMENTO"
                    disabled={isSubmitting}
                  />
                )}
              />
            </FormField>

            <FormField label="Fecha de Nacimiento" error={errors.birthdate}>
              <Controller
                name="birthdate"
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="date"
                    className="w-full bg-white text-black px-4 py-2 rounded-md"
                    disabled={isSubmitting}
                  />
                )}
              />
            </FormField>

            <FormField label="Género" error={errors.sex}>
              <Controller
                name="sex"
                control={control}
                render={({ field }) => (
                  <select
                    {...field}
                    className="w-full bg-white text-black px-4 py-2 rounded-md"
                    disabled={isSubmitting}
                  >
                    <option value="">SELECCIONE GÉNERO</option>
                    <option value="Masculino">Masculino</option>
                    <option value="Femenino">Femenino</option>
                    <option value="No binario">No binario</option>
                  </select>
                )}
              />
            </FormField>
          </div>

          {/* Información de Contacto */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Número Celular" error={errors.phone}>
              <Controller
                name="phone"
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    onChange={(e) => {
                      const value = e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 10);
                      field.onChange(value);
                    }}
                    className="w-full bg-white text-black px-4 py-2 rounded-md"
                    placeholder="NUMERO CELULAR"
                    disabled={isSubmitting}
                    maxLength={10}
                  />
                )}
              />
            </FormField>

            <FormField label="Correo Electrónico" error={errors.email}>
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="email"
                    onChange={(e) =>
                      field.onChange(e.target.value.toLowerCase())
                    }
                    className="w-full bg-white text-black px-4 py-2 rounded-md"
                    placeholder="correo@ejemplo.com"
                    disabled={isSubmitting}
                    autoComplete="new-email"
                  />
                )}
              />
            </FormField>
          </div>

          {/* Información Laboral */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              label="Tiempo en la Compañía (meses)"
              error={errors.companytime}
            >
              <Controller
                name="companytime"
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, "");
                      field.onChange(value ? parseInt(value) : "");
                    }}
                    className="w-full bg-white text-black px-4 py-2 rounded-md"
                    placeholder="MESES"
                    disabled={isSubmitting}
                  />
                )}
              />
            </FormField>

            <FormField label="Nivel Educativo" error={errors.academiclevel}>
              <Controller
                name="academiclevel"
                control={control}
                render={({ field }) => (
                  <select
                    {...field}
                    className="w-full bg-white text-black px-4 py-2 rounded-md"
                    disabled={isSubmitting}
                  >
                    <option value="">SELECCIONE NIVEL EDUCATIVO</option>
                    <option value="Primaria">Primaria</option>
                    <option value="Bachiller">Bachiller</option>
                    <option value="Técnico">Técnico</option>
                    <option value="Tecnólogo">Tecnólogo</option>
                    <option value="Profesional">Profesional</option>
                    <option value="Especialización">Especialización</option>
                    <option value="Maestría">Maestría</option>
                    <option value="Doctorado">Doctorado</option>
                  </select>
                )}
              />
            </FormField>

            <FormField
              label="Fecha de Graduación"
              error={errors.graduationdate}
            >
              <Controller
                name="graduationdate"
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="date"
                    className="w-full bg-white text-black px-4 py-2 rounded-md"
                    disabled={isSubmitting}
                  />
                )}
              />
            </FormField>

            <FormField label="Dirección" error={errors.address}>
              <Controller
                name="address"
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    className="w-full bg-white text-black px-4 py-2 rounded-md"
                    placeholder="DIRECCIÓN"
                    disabled={isSubmitting}
                  />
                )}
              />
            </FormField>
          </div>

          {/* Información de Ubicación */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Barrio" error={errors.neighborhood}>
              <Controller
                name="neighborhood"
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    onChange={(e) =>
                      field.onChange(e.target.value.toUpperCase())
                    }
                    className="w-full bg-white text-black px-4 py-2 rounded-md uppercase"
                    placeholder="BARRIO"
                    disabled={isSubmitting}
                  />
                )}
              />
            </FormField>

            <FormField label="Municipio" error={errors.municipality}>
              <Controller
                name="municipality"
                control={control}
                render={({ field }) => (
                  <select
                    {...field}
                    className="w-full bg-white text-black px-4 py-2 rounded-md"
                    disabled={isSubmitting}
                  >
                    <option value="">SELECCIONE MUNICIPIO</option>
                    <option value="Aguadas">Aguadas</option>
                    <option value="Anserma">Anserma</option>
                    <option value="Aranzazu">Aranzazu</option>
                    <option value="Belalcázar">Belalcázar</option>
                    <option value="Chinchiná">Chinchiná</option>
                    <option value="Filadelfia">Filadelfia</option>
                    <option value="La Dorada">La Dorada</option>
                    <option value="La Merced">La Merced</option>
                    <option value="Manizales">Manizales</option>
                    <option value="Manzanares">Manzanares</option>
                    <option value="Marmato">Marmato</option>
                    <option value="Marquetalia">Marquetalia</option>
                    <option value="Marulanda">Marulanda</option>
                    <option value="Neira">Neira</option>
                    <option value="Norcasia">Norcasia</option>
                    <option value="Pácora">Pácora</option>
                    <option value="Palestina">Palestina</option>
                    <option value="Pensilvania">Pensilvania</option>
                    <option value="Riosucio">Riosucio</option>
                    <option value="Risaralda">Risaralda</option>
                    <option value="Salamina">Salamina</option>
                    <option value="Samaná">Samaná</option>
                    <option value="San José">San José</option>
                    <option value="Supía">Supía</option>
                    <option value="Victoria">Victoria</option>
                    <option value="Villamaría">Villamaría</option>
                    <option value="Viterbo">Viterbo</option>
                  </select>
                )}
              />
            </FormField>
          </div>

          {/* Mostrar errores generales */}
          {Object.keys(errors).length > 0 && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              Por favor, corrige los errores en el formulario.
            </div>
          )}

          {/* Botones */}
          <div className="flex justify-center gap-4 pt-4">
            <button
              type="button"
              onClick={() => reset()}
              disabled={isSubmitting}
              className="bg-gray-600 hover:bg-gray-700 disabled:bg-gray-500 text-white px-6 py-3 rounded-md font-semibold"
            >
              Limpiar Formulario
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-6 py-3 rounded-md font-semibold transition-colors ${
                isSubmitting
                  ? "bg-gray-500 cursor-not-allowed"
                  : "bg-blueSena hover:bg-blueSena-dark text-white"
              }`}
            >
              {isSubmitting ? "Procesando..." : "Registrarse"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PeopleClientePage;
