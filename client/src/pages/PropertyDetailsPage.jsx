// One property with its owner and actions.
import { Building2, CalendarPlus, Pencil } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import DeleteButton from "../components/DeleteButton";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";
import Picture from "../components/Picture";
import ReusableButton from "../components/ReusableButton";
import StatusBadge from "../components/StatusBadge";
import { useAuth } from "../hooks/useAuth";
import { useAxios } from "../hooks/useAxios";
import { propertyService } from "../services/propertyService";
import { taka } from "../utils/format";

export default function PropertyDetailsPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { data: p, loading, error, reload } = useAxios(() => propertyService.get(id), [id]);
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  const canManage = user.role === "admin" || p.owner?._id === user._id;

  return (
    <>
      <PageHeader title={p.title} subtitle={`${p.address}, ${p.city}`}>
        {p.status === "Available" && <ReusableButton to={`/bookings/new?property=${p._id}`} icon={CalendarPlus}>Book this property</ReusableButton>}
        {canManage && (
          <>
            <ReusableButton to={`/properties/${p._id}/edit`} variant="outline" icon={Pencil}>Edit</ReusableButton>
            <DeleteButton title="Delete this property?" message="This also removes its pending and rejected bookings. It cannot be undone."
              success="Property deleted" action={() => propertyService.remove(p._id)} onDone={() => navigate("/properties")} />
          </>
        )}
      </PageHeader>
      <Picture src={p.image} alt={p.title} icon={Building2} className="h-64 w-full rounded-2xl md:h-96" />
      <div className="grid gap-5 lg:grid-cols-3">
        <section className="card space-y-4 lg:col-span-2">
          <p className="whitespace-pre-line text-slate-700">{p.description}</p>
          {p.amenities.length > 0 && (
            <ul className="flex flex-wrap gap-2" aria-label="Amenities">
              {p.amenities.map((a) => <li key={a} className="rounded-full bg-brand-soft px-3 py-1 text-sm text-brand-dark">{a}</li>)}
            </ul>
          )}
        </section>
        <section className="card">
          <div className="flex items-center justify-between gap-2">
            <p className="text-2xl font-extrabold text-brand">{taka(p.rentAmount)}<span className="text-sm font-normal text-slate-500"> / month</span></p>
            <StatusBadge status={p.status} />
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-y-2 text-sm">
            {[["Type", p.propertyType], ["Bedrooms", p.bedrooms], ["Bathrooms", p.bathrooms], ["Area", `${p.area} sq ft`], ["Owner", p.owner?.name], ["Contact", p.owner?.email]].map(([k, v]) => (
              <div key={k} className="contents"><dt className="text-slate-500">{k}</dt><dd className="break-all text-right font-medium">{v}</dd></div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
