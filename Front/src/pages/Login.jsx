import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faLock } from "@fortawesome/free-solid-svg-icons";
import { storage } from "../utils/storage";

function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm();
  const navigate = useNavigate();
  const { signin, errors: signinErrors, isAuthenticated } = useAuth();
  const [rememberCredentials, setRememberCredentials] = useState(false);

  useEffect(() => {
    const email = storage.getEmail();
    if (email) {
      setValue("email", email);
      setRememberCredentials(true);
    }
  }, [setValue]);

  const onSubmit = handleSubmit((data) => {
    if (rememberCredentials) storage.saveEmail(data.email);
    else storage.clearCredentials();

    signin(data);
  });

  useEffect(() => {
    if (isAuthenticated) navigate("/home");
  }, [isAuthenticated, navigate]);

  return (
    <div className="flex h-[calc(100vh-100px)] items-center justify-center">
      <div className="bg-ester max-w-md w-full p-10 rounded-md min-h-[50vh]">
        {signinErrors.map((error, i) => (
          <div
            key={i}
            className="bg-red-500 p-2 text-white text-center m-2 rounded-md"
          >
            {error}
          </div>
        ))}

        <h1 className="text-2xl font-bold text-blueSena mb-6">
          Iniciar Sesión
        </h1>

        <form onSubmit={onSubmit}>
          {/* Email */}
          <label className="block mb-2 text-white font-medium">
            Correo electrónico
          </label>
          <div className="flex items-center bg-white rounded-md mb-1">
            <FontAwesomeIcon icon={faUser} className="text-blueSena px-3" />
            <input
              type="email"
              {...register("email", { required: true })}
              className="w-full bg-white text-black px-4 py-2 rounded-md outline-none"
              placeholder="Correo electrónico"
              autoComplete="username"
            />
          </div>
          {errors.email && (
            <p className="text-red-500 text-sm mb-2">El correo es requerido</p>
          )}

          {/* Password */}
          <label className="block mb-2 mt-4 text-white font-medium">
            Contraseña
          </label>
          <div className="flex items-center bg-white rounded-md mb-1">
            <FontAwesomeIcon icon={faLock} className="text-blueSena px-3" />
            <input
              type="password"
              {...register("password", { required: true })}
              className="w-full bg-white text-black px-4 py-2 rounded-md outline-none"
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>
          {errors.password && (
            <p className="text-red-500 text-sm mb-2">
              La contraseña es requerida
            </p>
          )}

          {/* Checkbox */}
          <div className="flex items-center mt-4 mb-6">
            <input
              type="checkbox"
              id="rememberCredentials"
              checked={rememberCredentials}
              onChange={(e) => setRememberCredentials(e.target.checked)}
              className="w-4 h-4 text-blueSena bg-white border-gray-300 rounded focus:ring-blueSena focus:ring-2 cursor-pointer"
            />
            <label
              htmlFor="rememberCredentials"
              className="ml-2 text-sm text-blueSena cursor-pointer select-none"
            >
              Recordar mi correo en este dispositivo
            </label>
          </div>

          {/* Botón */}
          <div className="flex justify-center mt-4">
            <button
              type="submit"
              className="bg-blueSena hover:bg-blue-700 text-white py-2 px-8 rounded-md font-medium transition-colors w-full"
            >
              Ingresar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
