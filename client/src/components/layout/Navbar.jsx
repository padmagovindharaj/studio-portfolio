import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import Logo from '../ui/Logo.jsx';
import { NAV } from '../../content/site.js';

function activeKey(pathname, hash) {
  if (pathname.startsWith('/projects') || hash === '#work') return 'projects';
  if (hash === '#about') return 'about';
  if (pathname === '/') return 'home';
  return null;
}

function NavLinks({ current, onNavigate }) {
  return NAV.map((item) => (
    <Link
      key={item.key}
      to={item.to}
      className={current === item.key ? 'on' : undefined}
      aria-current={current === item.key ? 'page' : undefined}
      onClick={onNavigate}
    >
      {item.label}
    </Link>
  ));
}

export default function Navbar() {
  const { pathname, hash } = useLocation();
  const here = pathname + hash;
  // The drawer remembers which URL it was opened on, so it closes itself on navigation.
  const [openAt, setOpenAt] = useState(null);
  const open = openAt === here;
  const setOpen = (next) => setOpenAt(next ? here : null);
  const current = activeKey(pathname, hash);

  return (
    <nav aria-label="Main" className={open ? 'open' : undefined}>
      <Logo />
      <div className="pills">
        <NavLinks current={current} />
      </div>
      <Link className="nbtn" to="/contact">
        Let’s talk
      </Link>
      <button className="burger" type="button" aria-expanded={open} aria-controls="nav-drawer" onClick={() => setOpen(!open)}>
        Menu
      </button>
      <div className="drawer" id="nav-drawer">
        <NavLinks current={current} onNavigate={() => setOpen(false)} />
        <Link to="/contact" onClick={() => setOpen(false)}>
          Let’s talk
        </Link>
      </div>
    </nav>
  );
}
