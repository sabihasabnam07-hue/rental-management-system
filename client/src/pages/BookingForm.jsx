// Shared form for creating and editing a booking.
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import ReusableButton from "../components/ReusableButton";
import ReusableInput from "../components/ReusableInput";
import { useAuth } from "../hooks/useAuth";
import { useForm } from "../hooks/useForm";
import { bookingService } from "../services/bookingService";
import { taka, toInputDate } from "../utils/format";
import { validateBooking } from "../utils/validate";

export default function BookingForm({ booking, properties, tenants, initialProperty = "" }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const initial = {
    property: booking?.property?._id ?? (properties.some((p) => p._id === initialProperty) ? initialProperty : ""),
    tenant: booking?.tenant?._id ?? "",
    moveInDate: toInputDate(booking?.moveInDate),
    moveOutDate: toInputDate(booking?.moveOutDate),
    monthlyRent: booking ? String(booking.monthlyRent) : "",
    securityDeposit: booking ? String(booking.securityDeposit) : "",
  };

  const form = useForm(initial, validateBooking, async ({ property, monthlyRent, ...values }) => {
    const body = { ...values, ...(monthlyRent && { monthlyRent }) };
    const saved = booking ? await bookingService.update(booking._id, body) : await bookingService.create({ property, ...body });
    toast.success(booking ? "Booking updated" : "Booking request created");
    navigate(`/bookings/${saved._id}`);
  });

  const selected = booking?.property ?? properties.find((p) => p._id === form.values.property);
  // Only the owner of the property (or an admin) may change the rent
  const canSetRent = user.role === "admin" || (selected?.owner?._id ?? selected?.owner) === user._id;
  // Keep the current tenant selectable even if it belongs to someone else (admin or owner editing)
  const options = booking?.tenant && !tenants.some((t) => t._id === booking.tenant._id) ? [booking.tenant, ...tenants] : tenants;

  return (
    <form onSubmit={form.submit} noValidate className="card grid gap-4 sm:grid-cols-2">
      {booking
        ? <ReusableInput label="Property" value={booking.property?.title ?? ""} disabled readOnly />
        : (
          <ReusableInput label="Property" as="select" hint={properties.length ? "Only available properties are listed" : "No property is available right now"}
            {...form.field("property")}>
            <option value="">Choose a property</option>
            {properties.map((p) => <option key={p._id} value={p._id}>{p.title} ({taka(p.rentAmount)})</option>)}
          </ReusableInput>
        )}
      <div>
        <ReusableInput label="Tenant" as="select" {...form.field("tenant")}>
          <option value="">Choose a tenant</option>
          {options.map((t) => <option key={t._id} value={t._id}>{t.fullName} ({t.phone})</option>)}
        </ReusableInput>
        {!booking && <Link to="/tenants/new" className="mt-1 inline-block text-xs font-semibold text-brand">Add a new tenant</Link>}
      </div>
      <ReusableInput label="Move-in date" type="date" {...form.field("moveInDate")} />
      <ReusableInput label="Move-out date (optional)" type="date" {...form.field("moveOutDate")} />
      <ReusableInput label="Monthly rent (৳)" type="number" min="1" disabled={!canSetRent}
        placeholder={selected ? String(selected.rentAmount) : ""} hint="Leave empty to use the listed rent" {...form.field("monthlyRent")} />
      <ReusableInput label="Security deposit (৳)" type="number" min="0" {...form.field("securityDeposit")} />
      <div className="sm:col-span-2"><ErrorMessage message={form.formError} /></div>
      <div className="flex gap-2 sm:col-span-2">
        <ReusableButton type="submit" loading={form.busy}>{booking ? "Save changes" : "Create booking"}</ReusableButton>
        <ReusableButton variant="outline" onClick={() => navigate(-1)}>Cancel</ReusableButton>
      </div>
    </form>
  );
}
