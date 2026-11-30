import { useEffect } from 'react';
import { useParams } from 'react-router';
import { TopBand } from '../components/layout/SiteLayout.jsx';
import CaseStudy from '../components/projects/CaseStudy.jsx';
import PlaceholderProject from '../components/projects/PlaceholderProject.jsx';
import { ProjectBack, ProjectNext } from '../components/projects/ProjectNav.jsx';
import Button from '../components/ui/Button.jsx';
import StatusMessage from '../components/ui/StatusMessage.jsx';
import { STUDIO } from '../content/site.js';
import { useApi } from '../hooks/useApi.js';
import { api } from '../api/client.js';

const LAYOUTS = { 'case-study': CaseStudy, placeholder: PlaceholderProject };

export default function ProjectPage() {
  const { slug } = useParams();
  const { data: project, error, loading } = useApi((signal) => api.getProject(slug, { signal }), [slug]);

  useEffect(() => {
    if (project) document.title = `${project.name} · ${STUDIO.name}`;
  }, [project]);

  const Body = project ? LAYOUTS[project.layout] : null;

  return (
    <>
      <TopBand />
      <main id="main" className="e-page">
        <ProjectBack name={project?.name ?? '…'} />
        {Body ? (
          <>
            <Body project={project} />
            <ProjectNext nextSlug={project.nextSlug} nextName={project.nextName} />
          </>
        ) : (
          <div className="in sec">
            {error?.status === 404 ? (
              <div className="state">
                <p>We couldn’t find that project.</p>
                <Button to="/#work">See all projects</Button>
              </div>
            ) : (
              <StatusMessage loading={loading} error={error} />
            )}
          </div>
        )}
      </main>
    </>
  );
}
