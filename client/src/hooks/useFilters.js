// Keeps search, filters and page number in the URL, so refresh and Back keep them.
import { useSearchParams } from "react-router-dom";

export function useFilters() {
  const [params, setParams] = useSearchParams();
  const filters = Object.fromEntries(params);

  const setFilter = (name, value) =>
    setParams((current) => {
      const next = new URLSearchParams(current);
      value ? next.set(name, value) : next.delete(name);
      if (name !== "page") next.delete("page"); // a new filter starts at page 1
      return next;
    }, { replace: true });

  const clear = () => setParams({}, { replace: true });
  return { filters, setFilter, clear, active: [...params.keys()].some((k) => k !== "page") };
}
