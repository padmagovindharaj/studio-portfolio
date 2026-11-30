import { Link } from 'react-router';
import { STUDIO } from '../../content/site.js';

export function LogoMark({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 22 22" fill="currentColor" aria-hidden="true">
      <path d="M3 4h7l-3 7H3z" />
      <path d="M12 4h7l-3 7h-4z" opacity=".75" />
      <path d="M6 13h7l-3 7H6z" opacity=".55" />
    </svg>
  );
}

export default function Logo() {
  return (
    <Link className="logo" to="/">
      <LogoMark />
      {STUDIO.name}
    </Link>
  );
}
