import { readJson, route } from '../server/lib/http.js';
import { submitEnquiry } from '../server/services/contactService.js';

export default route({
  async POST(req) {
    const body = await readJson(req);
    const saved = await submitEnquiry(body, { userAgent: req.headers['user-agent'] });
    return { status: 201, body: { ok: true, id: saved.id } };
  },
});
