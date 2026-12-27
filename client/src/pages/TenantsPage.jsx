// Tenant list with search by name, email or phone.
import { Plus } from "lucide-react";
import EmptyState from "../components/EmptyState";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";
import Pagination from "../components/Pagination";
import ReusableButton from "../components/ReusableButton";
import SearchBar from "../components/SearchBar";
import TenantCard from "../components/TenantCard";
import { useAxios } from "../hooks/useAxios";
import { useFilters } from "../hooks/useFilters";
import { tenantService } from "../services/tenantService";

export default function TenantsPage() {
  const { filters, setFilter } = useFilters();
  const { data, loading, error, reload } = useAxios(() => tenantService.list(filters), [filters]);

  return (
    <>
      <PageHeader title="Tenants">
        <ReusableButton to="/tenants/new" icon={Plus}>Add tenant</ReusableButton>
      </PageHeader>
      <SearchBar placeholder="Search by name, email or phone" value={filters.search ?? ""} onChange={(v) => setFilter("search", v)} />
      <ErrorMessage message={error} onRetry={reload} />
      {loading && <LoadingSpinner />}
      {!loading && data && (
        <>
          {data.items.length
            ? <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{data.items.map((t) => <TenantCard key={t._id} tenant={t} />)}</div>
            : <EmptyState title="No tenants found" text={filters.search ? "Try a different search." : "Add a tenant before making a booking."} />}
          <Pagination info={data.pagination} onPage={(p) => setFilter("page", p)} />
        </>
      )}
    </>
  );
}
