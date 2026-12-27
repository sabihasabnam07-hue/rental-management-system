// Edit a pending booking.
import { useParams } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";
import { useAxios } from "../hooks/useAxios";
import { bookingService } from "../services/bookingService";
import { tenantService } from "../services/tenantService";
import BookingForm from "./BookingForm";

export default function EditBookingPage() {
  const { id } = useParams();
  const { data, loading, error, reload } = useAxios(() =>
    Promise.all([bookingService.get(id), tenantService.list({ limit: 100 })]), [id]);
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  const [booking, tenants] = data;
  if (!booking.permissions.canEdit) return <ErrorMessage message="This booking can no longer be edited." />;
  return (
    <>
      <PageHeader title="Edit booking" />
      <BookingForm booking={booking} properties={[]} tenants={tenants.items} />
    </>
  );
}
