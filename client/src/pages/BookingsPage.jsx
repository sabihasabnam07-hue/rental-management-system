// Booking list filtered by status, property and move-in date range.
import { Plus } from "lucide-react";
import BookingCard from "../components/BookingCard";
import EmptyState from "../components/EmptyState";
import ErrorMessage from "../components/ErrorMessage";
import FilterDropdown from "../components/FilterDropdown";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";
import Pagination from "../components/Pagination";
import ReusableButton from "../components/ReusableButton";
import ReusableInput from "../components/ReusableInput";
import { useAxios } from "../hooks/useAxios";
import { useFilters } from "../hooks/useFilters";
import { bookingService } from "../services/bookingService";
import { propertyService } from "../services/propertyService";

export default function BookingsPage() {
  const { filters, setFilter, clear, active } = useFilters();
  const { data, loading, error, reload } = useAxios(() => bookingService.list(filters), [filters]);
  const properties = useAxios(() => propertyService.list({ limit: 100 }));

  return (
    <>
      <PageHeader title="Bookings">
        <ReusableButton to="/bookings/new" icon={Plus}>New booking</ReusableButton>
      </PageHeader>
      <div className="card grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <FilterDropdown label="Any status" options={["Pending", "Approved", "Rejected", "Completed"]}
          value={filters.status} onChange={(v) => setFilter("status", v)} />
        <FilterDropdown label="All properties" options={(properties.data?.items ?? []).map((p) => [p._id, p.title])}
          value={filters.property} onChange={(v) => setFilter("property", v)} />
        <ReusableInput label="Move-in from" type="date" value={filters.from ?? ""} onChange={(e) => setFilter("from", e.target.value)} />
        <ReusableInput label="Move-in to" type="date" value={filters.to ?? ""} onChange={(e) => setFilter("to", e.target.value)} />
        {active && <ReusableButton variant="outline" onClick={clear}>Clear filters</ReusableButton>}
      </div>
      <ErrorMessage message={error} onRetry={reload} />
      {loading && <LoadingSpinner />}
      {!loading && data && (
        <>
          {data.items.length
            ? <div className="space-y-3">{data.items.map((b) => <BookingCard key={b._id} booking={b} />)}</div>
            : <EmptyState title="No bookings found" text={active ? "Try changing or clearing the filters." : "Create a booking to get started."} />}
          <Pagination info={data.pagination} onPage={(p) => setFilter("page", p)} />
        </>
      )}
    </>
  );
}
