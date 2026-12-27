// Loading indicator.
import { LoaderCircle } from "lucide-react";

export default function LoadingSpinner() {
  return (
    <div role="status" aria-label="Loading" className="flex justify-center py-16">
      <LoaderCircle className="h-8 w-8 animate-spin text-brand" />
    </div>
  );
}
