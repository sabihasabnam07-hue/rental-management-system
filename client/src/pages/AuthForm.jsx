// Shared split-screen form for Login and Register.
import { ArrowRight, Building2, CalendarCheck, Users } from "lucide-react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import PasswordInput from "../components/PasswordInput";
import ReusableButton from "../components/ReusableButton";
import ReusableInput from "../components/ReusableInput";
import { useAuth } from "../hooks/useAuth";
import { useForm } from "../hooks/useForm";
import { validateAuth } from "../utils/validate";

const HIGHLIGHTS = [
  [Building2, "Properties", "List homes with photos, rent and availability."],
  [Users, "Tenants", "Keep contact details and rental history organized."],
  [CalendarCheck, "Bookings", "Follow requests and approvals without double-booking."],
];
// Window pattern of the building drawing: 1 = light on
const WINDOWS = [1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0];

export default function AuthForm({ isRegister }) {
  const auth = useAuth();
  const form = useForm(
    { name: "", email: "", password: "", ...(isRegister && { confirmPassword: "" }) },
    (v) => validateAuth(v, isRegister),
    async ({ name, email, password }) => {
      const user = isRegister ? await auth.register({ name, email, password }) : await auth.login({ email, password });
      toast.success(`Welcome, ${user.name}`);
    }
  );
  const title = isRegister ? "Create your account" : "Welcome back";
  const subtitle = isRegister
    ? "Set up your RentNest account to manage properties, tenants and bookings."
    : "Sign in to pick up where you left off with your rentals.";

  return (
    <div className="grid bg-white lg:min-h-[calc(100vh-8rem)] lg:grid-cols-[45%_55%]">
      <aside className="hidden flex-col justify-between border-r border-white/10 bg-navy p-10 text-white lg:flex xl:p-14">
        <div>
          <h2 className="max-w-sm text-3xl font-bold leading-snug tracking-tight">
            A clearer way to manage every rental.
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">
            Keep your properties, tenants and bookings together, with availability and rent always in view.
          </p>
          <div className="mt-10 space-y-5">
            {HIGHLIGHTS.map(([Icon, label, detail]) => (
              <div key={label} className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-brand-soft">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold">{label}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-400">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div aria-hidden="true" className="mt-12 grid w-full max-w-60 grid-cols-6 gap-2 rounded-t-2xl bg-navy-light p-5 pb-0">
          {WINDOWS.map((on, i) => <span key={i} className={`h-9 rounded-t-md ${on ? "bg-amber-200" : "bg-navy"}`} />)}
        </div>
      </aside>

      <div className="flex items-center justify-center px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
        <div className="w-full max-w-md">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">
            {isRegister ? "Get started" : "Your account"}
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-navy sm:text-3xl">{title}</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{subtitle}</p>

          <form onSubmit={form.submit} noValidate className="mt-7 space-y-4">
            {isRegister && (
              <ReusableInput id="auth-name" label="Full name" autoComplete="name" placeholder="Your name"
                {...form.field("name")} />
            )}
            <ReusableInput id="auth-email" label="Email address" type="email" autoComplete="email"
              placeholder="you@example.com" {...form.field("email")} />
            <PasswordInput id="auth-password" label="Password"
              autoComplete={isRegister ? "new-password" : "current-password"}
              hint={isRegister ? "Use 8–72 characters" : undefined}
              {...form.field("password")} />
            {isRegister && (
              <PasswordInput id="auth-confirm-password" label="Confirm password" autoComplete="new-password"
                placeholder="Re-enter your password" {...form.field("confirmPassword")} />
            )}

            <ErrorMessage message={form.formError} />

            <ReusableButton type="submit" loading={form.busy} className="!py-2.5" icon={!form.busy ? ArrowRight : undefined}>
              {isRegister ? "Create account" : "Log in"}
            </ReusableButton>
          </form>

          <p className="mt-6 border-t border-slate-200 pt-5 text-center text-sm text-slate-600">
            {isRegister ? "Already have an account?" : "New to RentNest?"}{" "}
            <Link to={isRegister ? "/login" : "/register"} className="font-semibold text-brand hover:underline">
              {isRegister ? "Log in" : "Create an account"}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
