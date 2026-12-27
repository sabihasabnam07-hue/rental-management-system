// Error box with an optional retry button.
import { CircleAlert } from "lucide-react";
import ReusableButton from "./ReusableButton";

export default function ErrorMessage({ message, onRetry }) {
  if (!message) return null;
  return (
    <div role="alert" className="flex flex-wrap items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
      <CircleAlert className="h-5 w-5 shrink-0" />
      <span className="flex-1">{message}</span>
      {onRetry && <ReusableButton variant="outline" onClick={onRetry}>Try again</ReusableButton>}
    </div>
  );
}
