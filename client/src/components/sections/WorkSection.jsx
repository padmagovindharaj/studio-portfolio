import { useState } from 'react';
import ProjectGrid from '../projects/ProjectGrid.jsx';
import Section from '../ui/Section.jsx';
import StatusMessage from '../ui/StatusMessage.jsx';
import { useApi } from '../../hooks/useApi.js';
import { api } from '../../api/client.js';

const HEADER = {
  label: 'selected projects',
  title: 'Our projects',
  intro: 'Our own product, our client work, and design studies that show our range. Filter by what you need.',
};

/** "Our projects" gallery, loaded from GET /api/work. */
export default function WorkSection() {
  const [attempt, setAttempt] = useState(0);
  const { data, error, loading } = useApi((signal) => api.getWork({ signal }), [attempt]);

  return (
    <Section id="work" aria-label="Our projects">
      {data ? (
        <ProjectGrid filters={data.filters} items={data.items} header={HEADER} />
      ) : (
        <>
          <div className="shrow">
            <div className="sh">
              <span className="mono label">// {HEADER.label}</span>
              <h2>{HEADER.title}</h2>
            </div>
          </div>
          <StatusMessage loading={loading} error={error} onRetry={() => setAttempt((n) => n + 1)} />
        </>
      )}
    </Section>
  );
}
