// Header and footer for the landing, login and register pages.
import { Building2 } from "lucide-react";
import { Link, Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import ReusableButton from "../components/ReusableButton";
import { useAuth } from "../hooks/useAuth";

export default function PublicLayout() {
  const { user } = useAuth();
  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-navy text-white">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 p-4">
          <Link to="/" className="flex items-center gap-2 text-xl font-extrabold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand"><Building2 className="h-4 w-4" /></span>
            RentNest
          </Link>
          <div className="flex items-center gap-4 text-sm font-semibold">
            {user ? <ReusableButton to={user.role === "admin" ? "/dashboard" : "/home"}>
              {user.role === "admin" ? "Dashboard" : "Home"}
            </ReusableButton> : (
              <>
                <Link to="/login">Log in</Link>
                <ReusableButton to="/register">Register</ReusableButton>
              </>
            )}
          </div>
        </nav>
      </header>
      <main className="flex-1"><Outlet /></main>
      <Footer />
    </div>
  );
}
