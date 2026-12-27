// Property list with search, filters, sorting and pagination.
import { Plus } from "lucide-react";
import EmptyState from "../components/EmptyState";
import ErrorMessage from "../components/ErrorMessage";
import FilterDropdown from "../components/FilterDropdown";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";
import Pagination from "../components/Pagination";
import PropertyCard from "../components/PropertyCard";
import ReusableButton from "../components/ReusableButton";
import SearchBar from "../components/SearchBar";
import { useAxios } from "../hooks/useAxios";
import { useFilters } from "../hooks/useFilters";
import { propertyService } from "../services/propertyService";

export default function PropertiesPage() {
  const { filters, setFilter, clear, active } = useFilters();
  const { data, loading, error, reload } = useAxios(() => propertyService.list(filters), [filters]);
  const bind = (name) => ({ value: filters[name] ?? "", onChange: (v) => setFilter(name, v) });

  return (
    <>
      <PageHeader title="Properties">
        <ReusableButton to="/properties/new" icon={Plus}>Add property</ReusableButton>
      </PageHeader>
      <div className="card grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2"><SearchBar placeholder="Search title, address or city" {...bind("search")} /></div>
        <SearchBar icon={false} placeholder="Title" {...bind("title")} />
        <SearchBar icon={false} placeholder="Address" {...bind("address")} />
        <SearchBar icon={false} placeholder="City" {...bind("city")} />
        <FilterDropdown label="All types" options={["Apartment", "House", "Room", "Commercial"]} {...bind("propertyType")} />
        <FilterDropdown label="Any status" options={["Available", "Rented", "Maintenance"]} {...bind("status")} />
        <FilterDropdown label="Any bedrooms" options={[0, 1, 2, 3, 4, 5].map((n) => [String(n), `${n} bedroom${n === 1 ? "" : "s"}`])} {...bind("bedrooms")} />
        <SearchBar icon={false} type="number" placeholder="Minimum rent" {...bind("minRent")} />
        <SearchBar icon={false} type="number" placeholder="Maximum rent" {...bind("maxRent")} />
        <FilterDropdown label="Everyone's properties" options={[["true", "Only my properties"]]} {...bind("mine")} />
        <FilterDropdown label="Newest first" options={[["rent_asc", "Rent: low to high"], ["rent_desc", "Rent: high to low"]]} {...bind("sort")} />
        {active && <ReusableButton variant="outline" onClick={clear}>Clear filters</ReusableButton>}
      </div>

      <ErrorMessage message={error} onRetry={reload} />
      {loading && <LoadingSpinner />}
      {!loading && data && (
        <>
          {data.items.length
            ? <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{data.items.map((p) => <PropertyCard key={p._id} property={p} />)}</div>
            : <EmptyState title="No properties found" text={active ? "Try changing or clearing the filters." : "Add the first property."} />}
          <Pagination info={data.pagination} onPage={(p) => setFilter("page", p)} />
        </>
      )}
    </>
  );
}
