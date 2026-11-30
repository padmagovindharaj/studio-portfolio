import Braces from '../ui/Braces.jsx';
import { STUDIO } from '../../content/site.js';

export default function Footer() {
  const [first, ...rest] = STUDIO.name.split(' ');
  return (
    <footer>
      <div className="in">
        <div className="fbig">
          {rest.length ? (
            <>
              {first} <Braces>{rest.join(' ')}</Braces>
            </>
          ) : (
            <Braces>{first}</Braces>
          )}
        </div>
        <div className="frow2">
          <span className="mono">
            © {new Date().getFullYear()} {STUDIO.name} · {STUDIO.tagline}
          </span>
          <span className="mono socials">
            {STUDIO.socials.map((s) => (
              <a key={s.label} href={s.href}>
                {s.label}
              </a>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
