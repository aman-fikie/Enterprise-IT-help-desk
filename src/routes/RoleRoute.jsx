import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../hooks/useAuth";

/**
 * Route wrapper that restricts access based on user roles.
 * @param {Object} props
 * @param {string[]} props.allowedRoles - List of permitted roles (e.g., ['ADMIN', 'AGENT'])
 */
export default function RoleRoute({ allowedRoles = [] }) {
  const { user } = useAuth();

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/403" replace />;
  }

  return <Outlet />;
}
