const BARS = [30, 42, 38, 55, 50, 68, 74, 88];

/** Rising bar chart used for the "growth setup" card. */
export default function GrowthArt() {
  return (
    <div className="ph art-growth">
      <div>
        {BARS.map((h, i) => (
          <i key={i} style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}
