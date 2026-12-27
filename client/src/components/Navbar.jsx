// Top bar: menu button, logged-in user and logout.
import { LogOut, Menu, UserRound } from "lucide-react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Picture from "./Picture";
import ReusableButton from "./ReusableButton";

export default function Navbar({ onMenu }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const signOut = async () => {
    navigate("/"); // leave the private page before the user is cleared
    await logout();
    toast.success("Logged out");
  };

  return (
    <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3">
      <button aria-label="Open menu" onClick={onMenu} className="lg:hidden"><Menu className="h-6 w-6" /></button>
      <Link to="/profile" className="ml-auto flex min-w-0 items-center gap-2">
        <Picture src={user.profileImage} alt="" icon={UserRound} className="h-9 w-9 shrink-0 rounded-full" />
        <span className="min-w-0 text-sm leading-tight">
          <span className="block truncate font-semibold">{user.name}</span>
          <span className="block truncate text-xs capitalize text-slate-500">{user.role}</span>
        </span>
      </Link>
      <ReusableButton variant="outline" icon={LogOut} onClick={signOut}>Logout</ReusableButton>
    </header>
  );
}
