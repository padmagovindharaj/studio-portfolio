import { route } from '../server/lib/http.js';
import { listWorkItems } from '../server/repositories/projectsRepo.js';
import { WORK_FILTERS } from '../server/data/seed.js';

export default route(
  {
    async GET() {
      const items = await listWorkItems();
      return { filters: WORK_FILTERS, items };
    },
  },
  { cache: 'public, s-maxage=300, stale-while-revalidate=86400' },
);
