import { useMemo, useState } from 'react';
import ProjectCard from './ProjectCard.jsx';
import ProjectFilter from './ProjectFilter.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';

/** Header + filter + card grid. Filtering happens client-side on the loaded items. */
export default function ProjectGrid({ filters, items, header }) {
  const [active, setActive] = useState('All');

  const counts = useMemo(
    () => Object.fromEntries(filters.map((f) => [f, f === 'All' ? items.length : items.filter((i) => i.categories.includes(f)).length])),
    [filters, items],
  );
  const visible = active === 'All' ? items : items.filter((i) => i.categories.includes(active));

  return (
    <>
      <div className="shrow">
        <SectionHeader {...header} />
        <ProjectFilter filters={filters} counts={counts} active={active} onChange={setActive} />
      </div>
      <div className="e-grid">
        {visible.map((item) => (
          <ProjectCard key={item.id} item={item} />
        ))}
      </div>
    </>
  );
}
