// Shared form for Login and Register.
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import ReusableButton from "../components/ReusableButton";
import ReusableInput from "../components/ReusableInput";
import { useAuth } from "../hooks/useAuth";
import { useForm } from "../hooks/useForm";
import { validateAuth } from "../utils/validate";

export default function AuthForm({ isRegister }) {
  const auth = useAuth();
  const form = useForm({ name: "", email: "", password: "" }, (v) => validateAuth(v, isRegister), async ({ name, email, password }) => {
    const user = isRegister ? await auth.register({ name, email, password }) : await auth.login({ email, password });
    toast.success(`Welcome, ${user.name}`);
  });
  const title = isRegister ? "Create your account" : "Log in";

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <form onSubmit={form.submit} noValidate className="card space-y-4 !p-7">
        <h1 className="text-2xl font-bold text-navy">{title}</h1>
        {isRegister && <ReusableInput label="Name" autoComplete="name" {...form.field("name")} />}
        <ReusableInput label="Email" type="email" autoComplete="email" {...form.field("email")} />
        <ReusableInput label="Password" type="password" autoComplete={isRegister ? "new-password" : "current-password"}
          hint={isRegister ? "At least 8 characters" : undefined} {...form.field("password")} />
        <ErrorMessage message={form.formError} />
        <ReusableButton type="submit" loading={form.busy} className="w-full">{isRegister ? "Register" : "Log in"}</ReusableButton>
        <p className="text-center text-sm text-slate-600">
          {isRegister ? "Already registered?" : "New here?"}{" "}
          <Link to={isRegister ? "/login" : "/register"} className="font-semibold text-brand hover:underline">
            {isRegister ? "Log in" : "Create an account"}
          </Link>
        </p>
      </form>
    </div>
  );
}
