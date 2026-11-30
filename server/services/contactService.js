import { validateContact } from '../../shared/contact.js';
import { hasDatabase } from '../lib/db.js';
import { HttpError } from '../lib/http.js';
import { countRecentByEmail, createMessage } from '../repositories/contactRepo.js';

const MAX_PER_HOUR = 3;

export async function submitEnquiry(input, { userAgent } = {}) {
  // Honeypot: real visitors never see or fill this field. Pretend success for bots.
  if (typeof input?.company === 'string' && input.company.trim()) {
    return { id: null, ignored: true };
  }

  const result = validateContact(input);
  if (!result.ok) throw new HttpError(422, 'Please check the highlighted fields.', result.errors);

  if (!hasDatabase()) {
    throw new HttpError(503, 'The contact form is not connected yet. Please email us instead.');
  }

  if ((await countRecentByEmail(result.value.email)) >= MAX_PER_HOUR) {
    throw new HttpError(429, 'We already have your messages. We will reply within 24 hours.');
  }

  return createMessage({ ...result.value, userAgent });
}
