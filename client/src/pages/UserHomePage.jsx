// Website home page for normal users. All listings and numbers come from the API.
import { ArrowRight, Building2, CalendarCheck, CalendarPlus, CheckCircle2, Plus, Search, Sparkles, Users } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import BookingCard from "../components/BookingCard";
import EmptyState from "../components/EmptyState";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import PropertyCard from "../components/PropertyCard";
import ReusableButton from "../components/ReusableButton";
import StatCard from "../components/StatCard";
import { useAuth } from "../hooks/useAuth";
import { useAxios } from "../hooks/useAxios";
import { dashboardService } from "../services/dashboardService";
import { propertyService } from "../services/propertyService";

const BROWSE_TYPES = ["Apartment", "House", "Room", "Commercial"];
const START_LINKS = [
  { to: "/properties?status=Available", label: "Browse available homes", detail: "Search by city, rent and bedrooms", icon: Search },
  { to: "/properties/new", label: "List your property", detail: "Add photos, rent and details", icon: Plus },
  { to: "/bookings", label: "Follow your bookings", detail: "See requests, approvals and history", icon: CalendarCheck },
];

export default function UserHomePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState({ keyword: "", city: "", maxRent: "" });

  // Only "Available" properties are publicly browseable; Rented is set by an approved booking.
  const featured = useAxios(() => propertyService.list({ status: "Available", sort: "newest", limit: 6 }));
  const activity = useAxios(dashboardService.all);

  const onSearch = (event) => {
    event.preventDefault();
    const params = new URLSearchParams({ status: "Available" });
    if (search.keyword.trim()) params.set("search", search.keyword.trim());
    if (search.city.trim()) params.set("city", search.city.trim());
    if (search.maxRent) params.set("maxRent", search.maxRent);
    navigate(`/properties?${params}`);
  };
  const setField = (name) => (event) => setSearch((current) => ({ ...current, [name]: event.target.value }));

  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-20 pt-12 sm:px-6 lg:grid-cols-2 lg:items-center lg:pb-24 lg:pt-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-soft">
              <Sparkles className="h-3.5 w-3.5" /> Welcome back, {user.name}
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Find a place that feels like home.
            </h1>
            <p className="mt-4 max-w-xl text-base text-slate-300">
              Explore available rentals, list your own properties, and keep tenants and bookings organized in one place.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/properties?status=Available"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark">
                Browse properties <ArrowRight className="h-4 w-4" />
              </Link>
              <ReusableButton to="/properties/new" icon={Plus}
                className="!border-white/30 !bg-transparent !text-white hover:!bg-white/10">
                Add property
              </ReusableButton>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-navy-light p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-soft">Quick start</p>
            <div className="mt-3 space-y-2">
              {START_LINKS.map(({ to, label, detail, icon: Icon }) => (
                <Link key={to} to={to}
                  className="group flex items-center gap-3 rounded-xl bg-white/5 p-3 transition hover:bg-white/10">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-white">{label}</span>
                    <span className="block text-xs text-slate-300">{detail}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-white" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Search properties" className="relative z-10 mx-auto -mt-12 max-w-7xl px-4 sm:px-6">
        <form onSubmit={onSearch} className="card space-y-4 !p-6">
          <div>
            <h2 className="text-lg font-bold text-navy">Search rentals</h2>
            <p className="text-sm text-slate-500">Find an available home by location or budget.</p>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <div>
              <label htmlFor="home-search" className="text-xs font-semibold text-slate-700">Keyword</label>
              <input id="home-search" type="search" value={search.keyword} onChange={setField("keyword")}
                placeholder="Title, address or city" className="field" />
            </div>
            <div>
              <label htmlFor="home-city" className="text-xs font-semibold text-slate-700">City</label>
              <input id="home-city" type="text" value={search.city} onChange={setField("city")}
                placeholder="e.g. Cumilla" className="field" />
            </div>
            <div>
              <label htmlFor="home-rent" className="text-xs font-semibold text-slate-700">Max rent (৳ / month)</label>
              <input id="home-rent" type="number" min="0" value={search.maxRent} onChange={setField("maxRent")}
                placeholder="Any budget" className="field" />
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {BROWSE_TYPES.map((type) => (
                <Link key={type} to={`/properties?status=Available&propertyType=${type}`}
                  className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 transition hover:border-brand hover:text-brand">
                  {type}
                </Link>
              ))}
            </div>
            <ReusableButton type="submit" icon={Search}>Search properties</ReusableButton>
          </div>
        </form>
      </section>

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6">
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-navy">Available properties</h2>
              <p className="text-sm text-slate-500">Recently added places you can book.</p>
            </div>
            <Link to="/properties?status=Available" className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
              Browse all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <ErrorMessage message={featured.error} onRetry={featured.reload} />
          {featured.loading && !featured.data && <LoadingSpinner />}
          {featured.data && (featured.data.items.length
            ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {featured.data.items.map((property) => <PropertyCard key={property._id} property={property} />)}
              </div>
            : <EmptyState title="No available properties yet" text="Check back soon or add your first listing.">
                <ReusableButton to="/properties/new" icon={Plus}>Add property</ReusableButton>
              </EmptyState>)}
        </section>

        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-navy">Your rental activity</h2>
              <p className="text-sm text-slate-500">A snapshot of your properties, tenants and bookings.</p>
            </div>
            <Link to="/bookings" className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
              View all bookings <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <ErrorMessage message={activity.error} onRetry={activity.reload} />
          {activity.loading && !activity.data && <LoadingSpinner />}
          {activity.data && (
            <>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard label="My properties" value={activity.data.stats.totalProperties} icon={Building2} to="/properties?mine=true" />
                <StatCard label="Available now" value={activity.data.stats.availableProperties} icon={CheckCircle2} to="/properties?status=Available" />
                <StatCard label="My tenants" value={activity.data.stats.totalTenants} icon={Users} to="/tenants" />
                <StatCard label="My bookings" value={activity.data.stats.totalBookings} icon={CalendarCheck} to="/bookings" />
              </div>

              {activity.data.bookings.length
                ? <div className="space-y-3">{activity.data.bookings.map((b) => <BookingCard key={b._id} booking={b} />)}</div>
                : <EmptyState title="No bookings yet" text="Create your first booking to follow it here.">
                    <ReusableButton to="/bookings/new" icon={CalendarPlus}>New booking</ReusableButton>
                  </EmptyState>}
            </>
          )}
        </section>
      </div>
    </>
  );
}
