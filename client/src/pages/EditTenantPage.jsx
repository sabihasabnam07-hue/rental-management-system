// Edit a tenant.
import { useParams } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";
import { useAxios } from "../hooks/useAxios";
import { tenantService } from "../services/tenantService";
import TenantForm from "./TenantForm";

export default function EditTenantPage() {
  const { id } = useParams();
  const { data, loading, error, reload } = useAxios(() => tenantService.get(id), [id]);
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  return (
    <>
      <PageHeader title="Edit tenant" subtitle={data.fullName} />
      <TenantForm tenant={data} />
    </>
  );
}
