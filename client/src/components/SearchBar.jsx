// Search box that waits until typing stops before searching.
import { Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function SearchBar({ value = "", onChange, placeholder, type = "search", icon = true, label = placeholder }) {
  const [text, setText] = useState(value);
  const callback = useRef(onChange);
  callback.current = onChange;

  useEffect(() => setText(value), [value]); // e.g. after "Clear filters"
  useEffect(() => {
    if (text === value) return;
    const timer = setTimeout(() => callback.current(text), 400);
    return () => clearTimeout(timer);
  }, [text, value]);

  return (
    <div className="relative">
      {icon && <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />}
      <input type={type} min={type === "number" ? 0 : undefined} value={text} onChange={(e) => setText(e.target.value)}
        placeholder={placeholder} aria-label={label} className={`field !mt-0 ${icon ? "!pl-9" : ""}`} />
    </div>
  );
}
