// Labelled input, textarea or select with an error message.
// Optional `trailing` renders a control (such as a show/hide password button) inside the field.
export default function ReusableInput({ label, error, as: Tag = "input", className = "", hint, trailing, children, ...props }) {
  const message = error
    ? <span className="mt-1 block text-xs text-red-600">{error}</span>
    : hint && <span className="mt-1 block text-xs font-normal text-slate-500">{hint}</span>;

  if (trailing) {
    return (
      <div className={className}>
        <label htmlFor={props.id} className="block text-sm font-medium text-slate-700">{label}</label>
        <div className="relative mt-1">
          <Tag {...props} aria-invalid={!!error} className={`field !mt-0 !pr-11 ${error ? "!border-red-500" : ""}`}>{children}</Tag>
          <div className="absolute inset-y-0 right-0 flex items-center pr-2">{trailing}</div>
        </div>
        {message}
      </div>
    );
  }

  return (
    <label className={`block text-sm font-medium text-slate-700 ${className}`}>
      {label}
      <Tag {...props} aria-invalid={!!error} className={`field ${error ? "!border-red-500" : ""}`}>{children}</Tag>
      {message}
    </label>
  );
}
