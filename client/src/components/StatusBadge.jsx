// Coloured label for property and booking statuses.
export const STATUS_COLORS = {
  Available: "bg-emerald-500", Rented: "bg-brand", Maintenance: "bg-amber-500",
  Pending: "bg-amber-500", Approved: "bg-emerald-500", Rejected: "bg-red-500", Completed: "bg-slate-500",
};

export default function StatusBadge({ status }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-semibold text-slate-700">
      <span className={`h-2 w-2 rounded-full ${STATUS_COLORS[status]}`} />
      {status}
    </span>
  );
}
