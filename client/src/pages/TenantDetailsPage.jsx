// One tenant with edit and delete.
import { Pencil, User } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import DeleteButton from "../components/DeleteButton";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";
import Picture from "../components/Picture";
import ReusableButton from "../components/ReusableButton";
import { useAxios } from "../hooks/useAxios";
import { tenantService } from "../services/tenantService";

export default function TenantDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: t, loading, error, reload } = useAxios(() => tenantService.get(id), [id]);
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;

  return (
    <>
      <PageHeader title={t.fullName}>
        <ReusableButton to={`/tenants/${t._id}/edit`} variant="outline" icon={Pencil}>Edit</ReusableButton>
        <DeleteButton title="Delete this tenant?" message="This also removes their pending and rejected bookings. It cannot be undone."
          success="Tenant deleted" action={() => tenantService.remove(t._id)} onDone={() => navigate("/tenants")} />
      </PageHeader>
      <section className="card flex flex-col gap-6 sm:flex-row">
        <Picture src={t.profileImage} alt={t.fullName} icon={User} className="h-32 w-32 shrink-0 rounded-2xl" />
        <dl className="grid flex-1 gap-3 text-sm sm:grid-cols-2">
          {[["Email", t.email], ["Phone", t.phone], ["NID number", t.nidNumber], ["Address", t.address]].map(([k, v]) => (
            <div key={k}><dt className="text-slate-500">{k}</dt><dd className="break-words font-medium">{v}</dd></div>
          ))}
        </dl>
      </section>
    </>
  );
}
