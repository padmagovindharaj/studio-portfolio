/** Category pills with counts. Controlled: parent owns the active filter. */
export default function ProjectFilter({ filters, counts, active, onChange }) {
  return (
    <div className="e-filter" role="group" aria-label="Filter work">
      {filters.map((f) => (
        <button key={f} type="button" aria-pressed={f === active} onClick={() => onChange(f)}>
          {f}
          <sup>{counts[f] ?? 0}</sup>
        </button>
      ))}
    </div>
  );
}
