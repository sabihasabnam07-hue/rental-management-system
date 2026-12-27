// Route guards. ProtectedRoute needs a login; GuestRoute is for logged-out visitors.
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import ErrorMessage from "./ErrorMessage";
import LoadingSpinner from "./LoadingSpinner";

const homeFor = (role) => (role === "admin" ? "/dashboard" : "/home");

export default function ProtectedRoute({ roles }) {
  const { user, loading, error, restore } = useAuth();
  const location = useLocation();
  if (loading) return <LoadingSpinner />;
  if (error) return <div className="mx-auto max-w-lg p-6"><ErrorMessage message={error} onRetry={restore} /></div>;
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  if (roles && !roles.includes(user.role)) return <Navigate to={homeFor(user.role)} replace />;
  return <Outlet />;
}

export function GuestRoute() {
  const { user, loading } = useAuth();
  const from = useLocation().state?.from;
  if (loading) return <LoadingSpinner />;
  return user ? <Navigate to={from ? from.pathname + from.search : homeFor(user.role)} replace /> : <Outlet />;
}
