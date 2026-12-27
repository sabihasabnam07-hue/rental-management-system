// Labelled input, textarea or select with an error message.
export default function ReusableInput({ label, error, as: Tag = "input", className = "", hint, children, ...props }) {
  return (
    <label className={`block text-sm font-medium text-slate-700 ${className}`}>
      {label}
      <Tag {...props} aria-invalid={!!error} className={`field ${error ? "!border-red-500" : ""}`}>{children}</Tag>
      {error ? <span className="mt-1 block text-xs text-red-600">{error}</span>
        : hint && <span className="mt-1 block text-xs font-normal text-slate-500">{hint}</span>}
    </label>
  );
}
