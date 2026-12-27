// Property summary used in lists.
import { Bath, BedDouble, Building2, MapPin, Ruler } from "lucide-react";
import { Link } from "react-router-dom";
import { taka } from "../utils/format";
import Picture from "./Picture";
import StatusBadge from "./StatusBadge";

export default function PropertyCard({ property: p }) {
  return (
    <Link to={`/properties/${p._id}`} className="card flex flex-col overflow-hidden !p-0 transition hover:border-brand">
      <Picture src={p.image} alt={p.title} icon={Building2} className="h-40 w-full" />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-navy">{p.title}</h3>
          <StatusBadge status={p.status} />
        </div>
        <p className="flex items-center gap-1 text-sm text-slate-500"><MapPin className="h-4 w-4 shrink-0" />{p.address}, {p.city}</p>
        <p className="flex flex-wrap gap-3 text-sm text-slate-600">
          <span className="flex items-center gap-1"><BedDouble className="h-4 w-4" />{p.bedrooms} bed</span>
          <span className="flex items-center gap-1"><Bath className="h-4 w-4" />{p.bathrooms} bath</span>
          <span className="flex items-center gap-1"><Ruler className="h-4 w-4" />{p.area} sq ft</span>
        </p>
        <p className="mt-auto pt-1 text-lg font-bold text-brand">{taka(p.rentAmount)}<span className="text-sm font-normal text-slate-500"> / month</span></p>
      </div>
    </Link>
  );
}
