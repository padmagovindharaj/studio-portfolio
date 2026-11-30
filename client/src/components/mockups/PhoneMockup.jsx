import Photo from '../ui/Photo.jsx';

/** Rudho store on a phone screen. */
export default function PhoneMockup() {
  return (
    <div className="phone" role="img" aria-label="Rudho store on a phone">
      <div className="screen">
        <div className="s-top">
          <span>☰</span>
          <b>RUDHO</b>
          <span>♡ Bag</span>
        </div>
        <div className="s-hero pic" style={{ backgroundImage: 'url(/images/tb5.webp)' }}>
          <span>Rooted in India. Made by nature.</span>
        </div>
        <div className="s-grid">
          <div className="s-card">
            <Photo name="comb" />
            <b>Neem Wood Comb</b>₹259
          </div>
          <div className="s-card">
            <Photo name="obhb" />
            <b>Oval Bamboo Brush</b>₹599
          </div>
        </div>
        <div className="s-bar">
          <span>Buy Now</span>
          <span>₹329 →</span>
        </div>
      </div>
    </div>
  );
}
