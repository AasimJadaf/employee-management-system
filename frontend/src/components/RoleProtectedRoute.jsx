import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function RoleProtectedRoute({ children, allowedRole }) {
  const { user, token } = useAuth();

  if (!token) {
    return <Navigate to="/" replace />;
  }

  if (user?.role !== allowedRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default RoleProtectedRoute;