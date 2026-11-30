/** Endless scrolling strip of words (duplicated once so the loop is seamless). */
export default function Marquee({ items }) {
  const loop = [...items, ...items];
  return (
    <div className="marq" aria-hidden="true">
      <div>
        {loop.map((x, i) => (
          <span key={i}>{x}</span>
        ))}
      </div>
    </div>
  );
}
