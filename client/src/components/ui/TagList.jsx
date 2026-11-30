export default function TagList({ tags, className = 'tags' }) {
  return (
    <div className={className}>
      {tags.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}
