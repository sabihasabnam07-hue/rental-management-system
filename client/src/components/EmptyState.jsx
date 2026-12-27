// Shown when a list has nothing to display.
import { Inbox } from "lucide-react";

export default function EmptyState({ title, text, children }) {
  return (
    <div className="card flex flex-col items-center py-12 text-center">
      <Inbox className="h-10 w-10 text-slate-300" />
      <h2 className="mt-3 font-semibold">{title}</h2>
      {text && <p className="mt-1 max-w-sm text-sm text-slate-500">{text}</p>}
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}
