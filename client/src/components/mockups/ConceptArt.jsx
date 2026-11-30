const CONCEPTS = {
  fashion: {
    cls: 'cart-f',
    brand: 'NOIRE',
    nav: 'New · Women · Men',
    kicker: 'AW 27 lookbook',
    title: 'Quiet layers',
    cta: 'Shop the look',
    block: 'linear-gradient(160deg,#c9b6a3,#8d7562)',
    swatches: ['#d8cbbd', '#a99481', '#6f5d4f', '#e9e0d4'],
  },
  food: {
    cls: 'cart-g',
    brand: 'MASALA CO.',
    nav: 'Spices · Recipes · Boxes',
    kicker: 'Monthly box',
    title: 'Cook the coast',
    cta: 'Subscribe',
    block: 'radial-gradient(circle at 40% 40%,#f2a03d,#b33d12)',
    swatches: ['#e0662a', '#f2b45a', '#7a3a17', '#c8502a'],
    theme: { card: { background: '#fff6e9', color: '#5a2a12' }, accent: '#b33d12' },
  },
};

/** Mini storefront mock for self-initiated concept projects. */
export default function ConceptArt({ kind = 'fashion' }) {
  const c = CONCEPTS[kind] ?? CONCEPTS.fashion;
  const accent = c.theme?.accent;
  return (
    <div className={`ph ${c.cls}`}>
      <div className="cm" style={c.theme?.card}>
        <div className="cm-nav">
          <b style={accent ? { color: accent } : undefined}>{c.brand}</b>
          <span>{c.nav}</span>
        </div>
        <div className="cm-hero">
          <div>
            <small>{c.kicker}</small>
            <h5 style={accent ? { color: accent } : undefined}>{c.title}</h5>
            <em style={accent ? { background: accent } : undefined}>{c.cta}</em>
          </div>
          <div className="cm-blk" style={{ background: c.block }} />
        </div>
        <div className="cm-row">
          {c.swatches.map((s) => (
            <i key={s} style={{ background: s }} />
          ))}
        </div>
      </div>
    </div>
  );
}
