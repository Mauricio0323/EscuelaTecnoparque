import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../../api/axios";
import { toast } from "react-toastify";

function AccessCodePage() {
  const [accessCode, setAccessCode] = useState("");
  const [isValidating, setIsValidating] = useState(false);
  const navigate = useNavigate();

  const handleAccessSubmit = async (e) => {
    e.preventDefault();

    // Validaciones básicas
    if (!accessCode.trim()) {
      toast.error("Por favor ingrese un código de acceso");
      return;
    }

    if (accessCode.length !== 8) {
      toast.error("El código debe tener 8 caracteres");
      return;
    }

    setIsValidating(true);

    try {
      const res = await axios.post("/validate-access-code", {
        code: accessCode.trim().toUpperCase(),
      });

      if (res.data.valid) {
        toast.success("Código válido. Proceda con el registro.");

        // Navegar con el código validado en el state
        navigate("/add-people", {
          state: {
            accessCode: accessCode.trim().toUpperCase(),
            validated: true,
          },
        });
      } else {
        toast.error(
          "Código inválido o empresa no aprobada. Verifique e intente nuevamente."
        );
        setAccessCode("");
      }
    } catch (err) {
      const errorMessage =
        err.response?.data?.message ||
        "Error al validar el código. Intente nuevamente.";
      toast.error(errorMessage);
      setAccessCode("");
    } finally {
      setIsValidating(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4">
      <div className="p-8 md:p-10 rounded-xl shadow-lg w-full max-w-md bg-ester">
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
            Registro de Empleado
          </h2>
          <p className="text-gray-200 text-sm">
            Ingrese el código de acceso proporcionado por su empresa
          </p>
        </div>

        <form onSubmit={handleAccessSubmit} className="space-y-6">
          <div>
            <label className="block text-white text-sm font-medium mb-2">
              Código de Acceso <span className="text-red-300">*</span>
            </label>
            <input
              type="text"
              value={accessCode}
              onChange={(e) => {
                // Convertir a mayúsculas y limitar a 8 caracteres
                const value = e.target.value.toUpperCase().slice(0, 8);
                setAccessCode(value);
              }}
              placeholder="A1B2C3D4"
              maxLength={8}
              disabled={isValidating}
              autoFocus
              className="w-full bg-white text-black px-4 py-3 rounded-lg text-center text-lg font-mono tracking-wider uppercase focus:outline-none focus:ring-2 focus:ring-blueSena disabled:bg-gray-200 disabled:cursor-not-allowed"
            />
            <p className="text-gray-300 text-xs mt-2 text-center">
              Código de 8 caracteres alfanumérico
            </p>
          </div>

          <button
            type="submit"
            disabled={isValidating || accessCode.length !== 8}
            className={`w-full py-3 rounded-lg font-semibold transition-colors ${
              isValidating || accessCode.length !== 8
                ? "bg-gray-500 cursor-not-allowed text-gray-300"
                : "bg-blueSena hover:bg-blue-900 text-white"
            }`}
          >
            {isValidating ? "Validando..." : "Continuar"}
          </button>
        </form>

        <div className="mt-6 space-y-3">
          <div className="text-center pt-2 border-t border-gray-400">
            <button
              onClick={() => navigate("/login")}
              className="text-gray-300 text-sm hover:text-white underline"
            >
              ¿Ya tienes cuenta? Inicia sesión
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AccessCodePage;
