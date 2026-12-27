// Booking summary used in lists and on the dashboard.
import { Link } from "react-router-dom";
import { formatDate, taka } from "../utils/format";
import StatusBadge from "./StatusBadge";

export default function BookingCard({ booking: b }) {
  return (
    <Link to={`/bookings/${b._id}`} className="card flex flex-wrap items-center justify-between gap-3 transition hover:border-brand">
      <div className="min-w-0">
        <h3 className="font-semibold text-navy">{b.property?.title ?? "Removed property"}</h3>
        <p className="text-sm text-slate-500">{b.tenant?.fullName ?? "Removed tenant"}, moving in {formatDate(b.moveInDate)}</p>
      </div>
      <div className="flex items-center gap-3">
        <span className="font-bold text-brand">{taka(b.monthlyRent)}</span>
        <StatusBadge status={b.status} />
      </div>
    </Link>
  );
}
