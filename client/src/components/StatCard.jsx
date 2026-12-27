// One dashboard number.
import { Link } from "react-router-dom";

export default function StatCard({ label, value, icon: Icon, to }) {
  return (
    <Link to={to} className="card flex items-center gap-4 transition hover:border-brand">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand"><Icon className="h-5 w-5" /></span>
      <span>
        <span className="block text-2xl font-extrabold text-navy">{value}</span>
        <span className="block text-sm text-slate-500">{label}</span>
      </span>
    </Link>
  );
}
