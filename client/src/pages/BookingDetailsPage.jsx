// One booking with its property, tenant and actions.
import { Pencil } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate, useParams } from "react-router-dom";
import DeleteButton from "../components/DeleteButton";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";
import ReusableButton from "../components/ReusableButton";
import StatusBadge from "../components/StatusBadge";
import { useAxios } from "../hooks/useAxios";
import { errorMessage } from "../services/api";
import { bookingService } from "../services/bookingService";
import { formatDate, taka } from "../utils/format";

const ACTIONS = { Approved: ["Approve", "primary"], Rejected: ["Reject", "danger"], Completed: ["Mark completed", "primary"] };

export default function BookingDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [saving, setSaving] = useState("");
  const { data: b, loading, error, reload } = useAxios(() => bookingService.get(id), [id]);
  if (loading && !b) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;

  const setStatus = async (status) => {
    setSaving(status);
    try {
      await bookingService.setStatus(id, status);
      toast.success(`Booking ${status.toLowerCase()}`);
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      reload();
      setSaving("");
    }
  };

  const facts = [
    ["Booked on", formatDate(b.bookingDate)], ["Move-in", formatDate(b.moveInDate)], ["Move-out", formatDate(b.moveOutDate)],
    ["Monthly rent", taka(b.monthlyRent)], ["Security deposit", taka(b.securityDeposit)],
    ["Requested by", b.createdBy?.name ?? "Unknown"],
  ];

  return (
    <>
      <PageHeader title="Booking details">
        {b.permissions.nextStatuses.map((s) => (
          <ReusableButton key={s} variant={ACTIONS[s][1]} loading={saving === s} disabled={!!saving} onClick={() => setStatus(s)}>
            {ACTIONS[s][0]}
          </ReusableButton>
        ))}
        {b.permissions.canEdit && <ReusableButton to={`/bookings/${id}/edit`} variant="outline" icon={Pencil}>Edit</ReusableButton>}
        {b.permissions.canDelete && (
          <DeleteButton label="Cancel booking" title="Cancel this booking?" success="Booking cancelled"
            message={b.status === "Approved" ? "The booking is removed and the property becomes available again." : "The booking is removed permanently."}
            action={() => bookingService.remove(id)} onDone={() => navigate("/bookings")} />
        )}
      </PageHeader>

      <section className="card">
        <StatusBadge status={b.status} />
        <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
          {facts.map(([k, v]) => <div key={k}><dt className="text-slate-500">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
        </dl>
      </section>

      <div className="grid gap-5 md:grid-cols-2">
        <section className="card text-sm">
          <h2 className="mb-2 text-base font-bold text-navy">Property</h2>
          {b.property ? (
            <>
              <Link to={`/properties/${b.property._id}`} className="font-semibold text-brand hover:underline">{b.property.title}</Link>
              <p className="text-slate-600">{b.property.address}, {b.property.city}</p>
              <p className="mt-2"><StatusBadge status={b.property.status} /></p>
            </>
          ) : <p>This property was removed.</p>}
        </section>
        <section className="card text-sm">
          <h2 className="mb-2 text-base font-bold text-navy">Tenant</h2>
          {b.tenant ? (
            <>
              <p className="font-semibold">{b.tenant.fullName}</p>
              <p className="text-slate-600">{b.tenant.email}</p>
              <p className="text-slate-600">{b.tenant.phone}</p>
            </>
          ) : <p>This tenant was removed.</p>}
        </section>
      </div>
    </>
  );
}
