import { Outlet } from 'react-router';
import Footer from './Footer.jsx';
import Navbar from './Navbar.jsx';
import { useScrollToHash } from '../../hooks/useScrollToHash.js';

/**
 * Page shell. Pages render their own top band (`<TopBand>`) so the hero
 * glow can sit behind the nav on the home page only.
 */
export default function SiteLayout() {
  useScrollToHash();
  return (
    <div className="e">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Outlet />
      <Footer />
    </div>
  );
}

/** Nav plus optional hero content, with the gold light-beam background when `glow`. */
export function TopBand({ glow = false, children, after }) {
  return (
    <header className={glow ? 'top' : 'top plain'}>
      <div className="in">
        <Navbar />
        {children}
      </div>
      {after}
    </header>
  );
}
