import { Link, useNavigate } from 'react-router';
import ProjectArt from '../mockups/ProjectArt.jsx';
import TagList from '../ui/TagList.jsx';

const BADGES = {
  flagship: { text: 'Flagship product · details coming', concept: true },
  live: { text: 'Live client · rudho.in' },
  client: { text: 'Client work' },
  concept: { text: 'Concept · not a client', concept: true },
};

function CardLink({ item }) {
  if (item.projectSlug)
    return (
      <Link className="more" to={`/projects/${item.projectSlug}`}>
        View project →
      </Link>
    );
  if (item.status === 'concept') return <span className="more is-concept">Design study · shows our range</span>;
  return <span className="more is-muted">Coming soon</span>;
}

/** One tile in the work gallery. The whole card is clickable when it has a project page. */
export default function ProjectCard({ item }) {
  const navigate = useNavigate();
  const href = item.projectSlug ? `/projects/${item.projectSlug}` : null;
  const badge = BADGES[item.status];
  const cls = ['e-card', item.wide && 'wide', item.status === 'soon' && 'soon', href && 'go'].filter(Boolean).join(' ');

  return (
    <article
      className={cls}
      onClick={(e) => {
        if (href && !e.target.closest('a,button')) navigate(href);
      }}
    >
      <div className="img">
        <ProjectArt art={item.art} title={item.title} />
        {badge && (
          <span className={`live${badge.concept ? ' concept' : ''}`}>
            <i />
            {badge.text}
          </span>
        )}
      </div>
      <div className="body">
        <TagList tags={item.categories} />
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <CardLink item={item} />
      </div>
    </article>
  );
}
