// Tenant summary used in lists.
import { Mail, Phone, User } from "lucide-react";
import { Link } from "react-router-dom";
import Picture from "./Picture";

export default function TenantCard({ tenant: t }) {
  return (
    <Link to={`/tenants/${t._id}`} className="card flex items-center gap-4 transition hover:border-brand">
      <Picture src={t.profileImage} alt={t.fullName} icon={User} className="h-14 w-14 shrink-0 rounded-full" />
      <div className="min-w-0 text-sm text-slate-600">
        <h3 className="truncate text-base font-semibold text-navy">{t.fullName}</h3>
        <p className="flex items-center gap-1.5 truncate"><Mail className="h-4 w-4 shrink-0" />{t.email}</p>
        <p className="flex items-center gap-1.5"><Phone className="h-4 w-4 shrink-0" />{t.phone}</p>
      </div>
    </Link>
  );
}
