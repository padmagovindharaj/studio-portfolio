import BrowserBar from './BrowserBar.jsx';
import Photo from '../ui/Photo.jsx';

/** Small browser window showing the Rudho home page (hero visual). */
export default function RudhoBrowser({ style }) {
  return (
    <div className="browser" style={style} role="img" aria-label="The Rudho store home page">
      <BrowserBar url="rudho.in" />
      <div className="b-nav">
        <span>Shop</span>
        <b>RUDHO</b>
        <span>Bag (2)</span>
      </div>
      <div className="b-hero" style={{ minHeight: 110 }}>
        <div>
          <h4 style={{ fontSize: 15 }}>Rooted in India. Made by nature.</h4>
          <em>Shop now</em>
        </div>
        <Photo name="tb5" />
      </div>
    </div>
  );
}
