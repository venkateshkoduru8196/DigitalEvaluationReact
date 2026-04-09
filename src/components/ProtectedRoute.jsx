import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // not logged in
  if (!token) {
    return <Navigate to="/" />;
  }

  // role check
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <h2>Access Denied</h2>;
  }

  return children;
}

export default ProtectedRoute;