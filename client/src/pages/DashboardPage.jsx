// Statistics and recent activity, all loaded from the API.
import { Building2, CalendarCheck, DoorOpen, KeyRound, Users } from "lucide-react";
import BookingCard from "../components/BookingCard";
import EmptyState from "../components/EmptyState";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";
import PropertyCard from "../components/PropertyCard";
import ReusableButton from "../components/ReusableButton";
import StatCard from "../components/StatCard";
import { STATUS_COLORS } from "../components/StatusBadge";
import { useAuth } from "../hooks/useAuth";
import { useAxios } from "../hooks/useAxios";
import { dashboardService } from "../services/dashboardService";

function StatusOverview({ title, counts }) {
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  return (
    <section className="card">
      <h2 className="mb-3 font-bold text-navy">{title}</h2>
      <ul className="space-y-3">
        {Object.entries(counts).map(([status, count]) => (
          <li key={status}>
            <div className="flex justify-between text-sm"><span>{status}</span><span className="font-semibold">{count}</span></div>
            <div className="mt-1 h-2 rounded-full bg-slate-100">
              <div className={`h-2 rounded-full ${STATUS_COLORS[status]}`} style={{ width: `${total ? (count / total) * 100 : 0}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const { data, loading, error, reload } = useAxios(dashboardService.all);
  if (loading && !data) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  const { stats, properties, bookings } = data;

  return (
    <>
      <PageHeader title={`Welcome, ${user.name}`} subtitle={user.role === "admin" ? "Figures for all accounts" : "Figures for your own records"}>
        <ReusableButton to="/properties/new">Add property</ReusableButton>
      </PageHeader>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Total properties" value={stats.totalProperties} icon={Building2} to="/properties" />
        <StatCard label="Available" value={stats.availableProperties} icon={DoorOpen} to="/properties?status=Available" />
        <StatCard label="Rented" value={stats.rentedProperties} icon={KeyRound} to="/properties?status=Rented" />
        <StatCard label="Total tenants" value={stats.totalTenants} icon={Users} to="/tenants" />
        <StatCard label="Total bookings" value={stats.totalBookings} icon={CalendarCheck} to="/bookings" />
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <StatusOverview title="Property status" counts={stats.propertyStatus} />
        <StatusOverview title="Booking status" counts={stats.bookingStatus} />
      </div>
      <h2 className="text-lg font-bold text-navy">Recent properties</h2>
      {properties.length
        ? <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{properties.map((p) => <PropertyCard key={p._id} property={p} />)}</div>
        : <EmptyState title="No properties yet" text="Add your first property to see it here." />}
      <h2 className="text-lg font-bold text-navy">Recent bookings</h2>
      {bookings.length
        ? <div className="space-y-3">{bookings.map((b) => <BookingCard key={b._id} booking={b} />)}</div>
        : <EmptyState title="No bookings yet" text="Bookings appear here once a tenant is booked into a property." />}
    </>
  );
}
