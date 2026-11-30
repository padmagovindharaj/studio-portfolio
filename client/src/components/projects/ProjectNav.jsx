import { Link } from 'react-router';

/** "← All projects" bar at the top of a project page. */
export function ProjectBack({ name }) {
  return (
    <div className="in pback">
      <Link to="/#work">← All projects</Link>
      <span className="mono">Projects / {name}</span>
    </div>
  );
}

/** "Let's talk" + "Next project" links at the bottom of a project page. */
export function ProjectNext({ nextSlug, nextName }) {
  return (
    <div className="in pnext">
      <Link to="/contact" className="talk">
        Let’s talk about your project
      </Link>
      {nextSlug && <Link to={`/projects/${nextSlug}`}>Next project: {nextName ?? nextSlug} →</Link>}
    </div>
  );
}
