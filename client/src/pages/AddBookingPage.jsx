// Create a booking.
import { useSearchParams } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";
import { useAxios } from "../hooks/useAxios";
import { propertyService } from "../services/propertyService";
import { tenantService } from "../services/tenantService";
import BookingForm from "./BookingForm";

export default function AddBookingPage() {
  const [params] = useSearchParams();
  const { data, loading, error, reload } = useAxios(() =>
    Promise.all([propertyService.list({ status: "Available", limit: 100 }), tenantService.list({ limit: 100 })]));
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  const [properties, tenants] = data;
  return (
    <>
      <PageHeader title="New booking" subtitle="The property owner or an admin approves it" />
      <BookingForm properties={properties.items} tenants={tenants.items} initialProperty={params.get("property") ?? ""} />
    </>
  );
}
