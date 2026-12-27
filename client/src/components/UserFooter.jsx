// Website footer for signed-in normal users.
import { Building2 } from "lucide-react";
import { Link } from "react-router-dom";

const COLUMNS = [
  { title: "Explore", links: [["Home", "/home"], ["Browse properties", "/properties?status=Available"]] },
  { title: "Manage", links: [["My properties", "/properties?mine=true"], ["Add property", "/properties/new"], ["My tenants", "/tenants"], ["My bookings", "/bookings"]] },
  { title: "Account", links: [["Profile", "/profile"]] },
];

export default function UserFooter() {
  return (
    <footer className="mt-10 border-t border-navy-light bg-navy text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 md:grid-cols-4">
        <div>
          <Link to="/home" className="flex items-center gap-2 text-lg font-extrabold text-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand"><Building2 className="h-4 w-4" /></span>
            RentNest
          </Link>
          <p className="mt-3 max-w-xs text-sm text-slate-400">
            Explore available rentals and keep your properties, tenants and bookings organized in one place.
          </p>
        </div>
        {COLUMNS.map(({ title, links }) => (
          <div key={title}>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white">{title}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {links.map(([label, to]) => (
                <li key={to}><Link to={to} className="transition hover:text-white">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-navy-light py-4 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} RentNest Rental Management System
      </div>
    </footer>
  );
}
