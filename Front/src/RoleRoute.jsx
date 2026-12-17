import { Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import PropTypes from "prop-types";

function RoleRoute({ children, allowedRoles = [] }) {
  const { user, loading } = useAuth();

  if (loading) return <h1>Cargando...</h1>;

  // Si no hay usuario o su rol no está permitido, redirige
  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/home" replace />;
  }

  return children;
}

RoleRoute.propTypes = {
  children: PropTypes.node.isRequired,
  allowedRoles: PropTypes.arrayOf(PropTypes.string),
};

export default RoleRoute;
