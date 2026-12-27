// Landing page.
import { Building2, CalendarCheck, Users } from "lucide-react";
import ReusableButton from "../components/ReusableButton";
import { useAuth } from "../hooks/useAuth";

const FEATURES = [
  [Building2, "Properties", "List apartments, houses, rooms and shops with photos, rent and amenities."],
  [Users, "Tenants", "Keep each tenant's phone, NID and address in one place and find them by search."],
  [CalendarCheck, "Bookings", "Approve or reject requests. A property can never be rented twice at once."],
];
// Window pattern of the building drawing: 1 = light on
const WINDOWS = [1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1];

export default function HomePage() {
  const { user } = useAuth();
  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-6xl items-end gap-10 px-4 pt-14 md:grid-cols-2">
          <div className="pb-14">
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">Know which homes are free, rented or waiting.</h1>
            <p className="mt-4 max-w-md text-slate-300">RentNest keeps your properties, tenants and rental bookings together, so the answer is one glance away.</p>
            <ReusableButton
              to={user ? (user.role === "admin" ? "/dashboard" : "/home") : "/register"}
              className="mt-7 !px-6 !py-3"
            >
              {user ? (user.role === "admin" ? "Open dashboard" : "Open home") : "Create an account"}
            </ReusableButton>
          </div>
          <div aria-hidden="true" className="mx-auto grid w-full max-w-xs grid-cols-4 gap-3 rounded-t-3xl bg-navy-light p-6 pb-0">
            {WINDOWS.map((on, i) => <span key={i} className={`h-12 rounded-t-lg ${on ? "bg-amber-200" : "bg-navy"}`} />)}
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-5 px-4 py-12 md:grid-cols-3">
        {FEATURES.map(([Icon, title, text]) => (
          <div key={title} className="card">
            <Icon className="h-7 w-7 text-brand" />
            <h2 className="mt-3 text-lg font-bold text-navy">{title}</h2>
            <p className="mt-1 text-sm text-slate-600">{text}</p>
          </div>
        ))}
      </section>
    </>
  );
}
