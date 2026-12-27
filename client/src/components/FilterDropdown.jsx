// Select used for filters and sorting. The first option means "no filter".
export default function FilterDropdown({ label, value = "", onChange, options }) {
  return (
    <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className="field !mt-0">
      <option value="">{label}</option>
      {options.map((o) => {
        const [v, text] = Array.isArray(o) ? o : [o, o];
        return <option key={v} value={v}>{text}</option>;
      })}
    </select>
  );
}
