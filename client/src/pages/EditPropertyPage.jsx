// Edit a property (owner or admin).
import { useParams } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";
import { useAuth } from "../hooks/useAuth";
import { useAxios } from "../hooks/useAxios";
import { propertyService } from "../services/propertyService";
import PropertyForm from "./PropertyForm";

export default function EditPropertyPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { data, loading, error, reload } = useAxios(() => propertyService.get(id), [id]);
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  if (user.role !== "admin" && data.owner?._id !== user._id) return <ErrorMessage message="You can only edit your own properties." />;
  return (
    <>
      <PageHeader title="Edit property" subtitle={data.title} />
      <PropertyForm property={data} />
    </>
  );
}
