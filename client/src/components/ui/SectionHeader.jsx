/** "// label" + big uppercase heading + optional intro, as used across the site. */
export default function SectionHeader({ label, title, intro, children }) {
  return (
    <div className="sh">
      {label && <span className="mono label">// {label}</span>}
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
      {children}
    </div>
  );
}
