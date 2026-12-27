// Website navigation for signed-in normal users.
import { Building2, CalendarCheck, Home, LayoutGrid, LogOut, Menu, UserRound, Users, X } from "lucide-react";
import toast from "react-hot-toast";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Picture from "./Picture";
import ReusableButton from "./ReusableButton";

const LINKS = [
  { to: "/home", label: "Home", icon: Home, active: (path) => path === "/home" },
  { to: "/properties", label: "Browse Properties", icon: LayoutGrid, active: (path, params) => path === "/properties" && params.get("mine") !== "true" },
  { to: "/properties?mine=true", label: "My Properties", icon: Building2, active: (path, params) => path.startsWith("/properties") && params.get("mine") === "true" },
  { to: "/tenants", label: "My Tenants", icon: Users, active: (path) => path.startsWith("/tenants") },
  { to: "/bookings", label: "My Bookings", icon: CalendarCheck, active: (path) => path.startsWith("/bookings") },
];

export default function UserNavbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const [open, setOpen] = useState(false);
  const params = new URLSearchParams(search);

  const signOut = async () => {
    setOpen(false);
    navigate("/"); // leave the private page before the user is cleared
    await logout();
    toast.success("Logged out");
  };

  const linkClass = (active) =>
    `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition ${
      active ? "bg-brand-soft text-brand" : "text-slate-600 hover:bg-slate-100 hover:text-navy"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link to="/home" onClick={() => setOpen(false)} className="flex items-center gap-2 text-xl font-extrabold text-navy">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white"><Building2 className="h-5 w-5" /></span>
          RentNest
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {LINKS.map(({ to, label, icon: Icon, active }) => (
            <Link key={label} to={to} aria-current={active(pathname, params) ? "page" : undefined}
              className={linkClass(active(pathname, params))}>
              <Icon className="h-4 w-4" /> {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/profile" onClick={() => setOpen(false)} aria-label="Your profile"
            className="hidden items-center gap-2 rounded-lg px-2 py-1 transition hover:bg-slate-100 sm:flex">
            <Picture src={user.profileImage} alt="" icon={UserRound} className="h-9 w-9 shrink-0 rounded-full" />
            <span className="hidden max-w-28 truncate text-sm font-semibold text-navy xl:block">{user.name}</span>
          </Link>
          <ReusableButton variant="outline" icon={LogOut} onClick={signOut} className="hidden sm:inline-flex">
            Logout
          </ReusableButton>
          <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
            onClick={() => setOpen((v) => !v)} className="rounded-lg p-2 text-navy hover:bg-slate-100 lg:hidden">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile navigation" className="border-t border-slate-200 bg-white lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3 sm:px-6">
            {LINKS.map(({ to, label, icon: Icon, active }) => (
              <Link key={label} to={to} onClick={() => setOpen(false)} aria-current={active(pathname, params) ? "page" : undefined}
                className={linkClass(active(pathname, params))}>
                <Icon className="h-4 w-4" /> {label}
              </Link>
            ))}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
              <Link to="/profile" onClick={() => setOpen(false)} className="flex min-w-0 items-center gap-2 text-sm font-semibold text-navy">
                <Picture src={user.profileImage} alt="" icon={UserRound} className="h-8 w-8 shrink-0 rounded-full" />
                <span className="truncate">{user.name}</span>
              </Link>
              <ReusableButton variant="outline" icon={LogOut} onClick={signOut}>Logout</ReusableButton>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
