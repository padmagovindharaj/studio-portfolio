import { HttpError, route } from '../../server/lib/http.js';
import { getProject } from '../../server/repositories/projectsRepo.js';

export default route(
  {
    async GET(req) {
      const slug = String(req.query?.slug ?? '');
      if (!/^[a-z0-9-]{1,80}$/.test(slug)) throw new HttpError(404, 'Project not found.');
      const project = await getProject(slug);
      if (!project) throw new HttpError(404, 'Project not found.');
      return project;
    },
  },
  { cache: 'public, s-maxage=300, stale-while-revalidate=86400' },
);
