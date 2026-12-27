// Button or link with shared styles and a loading spinner.
import { LoaderCircle } from "lucide-react";
import { Link } from "react-router-dom";

const variants = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  outline: "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50",
  danger: "bg-red-600 text-white hover:bg-red-700",
};

export default function ReusableButton({ to, variant = "primary", loading, icon: Icon, className = "", children, ...props }) {
  const style = `inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`;
  const content = (
    <>
      {loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : Icon && <Icon className="h-4 w-4" />}
      {children}
    </>
  );
  if (to) return <Link to={to} className={style} {...props}>{content}</Link>;
  return <button type="button" {...props} disabled={loading || props.disabled} className={style}>{content}</button>;
}
