import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getRegisterRequest, updateRegistersRequest } from "../../api/auth";

export default function EditarRegister() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
  const [loaded, setLoaded] = useState(false);
  const [userRole, setUserRole] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoaded(false);
    setError("");
    getRegisterRequest(id)
      .then(({ data }) => {
        if (!active) return;
        reset({ username: data.username, email: data.email, password: "" });
        setUserRole(data.role);
        setLoaded(true);
      })
      .catch((error) => {
        if (active) setError(error.response?.data?.message || "No se pudo cargar el usuario.");
      });
    return () => { active = false; };
  }, [id, reset]);

  const onSubmit = handleSubmit(async (values) => {
    setError("");
    if (!values.password) delete values.password;
    try {
      await updateRegistersRequest(id, values);
      navigate("/VerRegister");
    } catch (error) {
      setError(error.response?.data?.message || "No se pudo actualizar el usuario.");
    }
  });

  return (
    <div className="max-w-md mx-auto my-8 p-8 bg-blueSena rounded-md text-white">
      <h1 className="text-2xl font-bold mb-4">Editar usuario</h1>
      {error && <p role="alert" className="bg-red-600 p-3 mb-4">{error}</p>}
      {!loaded && !error && <p>Cargando usuario...</p>}
      {loaded && <form onSubmit={onSubmit}>
        <label htmlFor="username">Nombre</label>
        <input id="username" {...register("username", { required: "El nombre es requerido" })} className="w-full text-black p-2 my-2 rounded" />
        {errors.username && <p>{errors.username.message}</p>}
        <label htmlFor="email">Correo electrónico</label>
        <input id="email" type="email" {...register("email", { required: "El correo es requerido" })} className="w-full text-black p-2 my-2 rounded" />
        {errors.email && <p>{errors.email.message}</p>}
        <p className="my-2">Rol: {userRole}</p>
        <label htmlFor="password">Nueva contraseña</label>
        <input id="password" type="password" autoComplete="new-password" placeholder="Deja en blanco para conservar la actual" {...register("password", { minLength: { value: 6, message: "Usa al menos 6 caracteres" } })} className="w-full text-black p-2 my-2 rounded" />
        {errors.password && <p>{errors.password.message}</p>}
        <button type="submit" disabled={isSubmitting} className="bg-ester px-4 py-2 my-4 rounded disabled:opacity-50">{isSubmitting ? "Guardando..." : "Guardar cambios"}</button>
      </form>}
      <Link to="/VerRegister" className="block underline">Volver a usuarios</Link>
    </div>
  );
}
