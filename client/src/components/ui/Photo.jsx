/** Product photo used as a cover background (keeps the template's crop behaviour). */
export default function Photo({ name, className = '', style, label }) {
  return (
    <div
      className={`pic ${className}`.trim()}
      style={{ backgroundImage: `url(/images/${name}.webp)`, ...style }}
      role={label ? 'img' : undefined}
      aria-label={label}
    />
  );
}
