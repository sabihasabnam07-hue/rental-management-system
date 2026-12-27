// Navigation. Fixed on large screens, slides in on small ones.
import { Building2, CalendarCheck, LayoutDashboard, ShieldCheck, UserRound, Users, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const LINKS = [
  ["/dashboard", "Dashboard", LayoutDashboard],
  ["/properties", "Properties", Building2],
  ["/tenants", "Tenants", Users],
  ["/bookings", "Bookings", CalendarCheck],
  ["/profile", "Profile", UserRound],
];

export default function Sidebar({ open, onClose }) {
  const { user } = useAuth();
  const links = user.role === "admin" ? [...LINKS, ["/users", "Accounts", ShieldCheck]] : LINKS;
  return (
    <>
      {open && <button aria-label="Close menu" onClick={onClose} className="fixed inset-0 z-20 bg-navy/50 lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-30 flex w-60 flex-col bg-navy p-4 text-slate-300 transition-all lg:visible lg:translate-x-0 ${open ? "visible translate-x-0" : "invisible -translate-x-full"}`}>
        <div className="mb-6 flex items-center justify-between px-2">
          <span className="text-xl font-extrabold text-white">RentNest</span>
          <button aria-label="Close menu" onClick={onClose} className="lg:hidden"><X className="h-5 w-5" /></button>
        </div>
        <nav className="space-y-1">
          {links.map(([to, label, Icon]) => (
            <NavLink key={to} to={to} onClick={onClose}
              className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${isActive ? "bg-brand text-white" : "hover:bg-navy-light"}`}>
              <Icon className="h-4 w-4" /> {label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
