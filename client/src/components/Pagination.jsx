// Previous / next page controls.
import { useEffect } from "react";
import ReusableButton from "./ReusableButton";

export default function Pagination({ info, onPage }) {
  const { page, pages, total } = info;
  // If the last item on a page was deleted, step back
  useEffect(() => { if (page > pages) onPage(String(pages)); }, [page, pages, onPage]);
  if (total === 0) return null;
  return (
    <nav aria-label="Pages" className="flex items-center justify-between gap-3 text-sm text-slate-600">
      <span>Page {page} of {pages} ({total} found)</span>
      <div className="flex gap-2">
        <ReusableButton variant="outline" disabled={page <= 1} onClick={() => onPage(String(page - 1))}>Previous</ReusableButton>
        <ReusableButton variant="outline" disabled={page >= pages} onClick={() => onPage(String(page + 1))}>Next</ReusableButton>
      </div>
    </nav>
  );
}
