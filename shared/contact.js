// Shared by the React form and the Node API so both validate the same way.
export const PROJECT_TYPES = [
  'A new website',
  'A custom web application',
  'An e-commerce store',
  'UI/UX design',
  'Cloud deployment & maintenance',
  'A free website review',
];

export const LIMITS = { name: 100, email: 200, website: 200, message: 5000 };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validates a contact enquiry.
 * @returns {{ ok: true, value: object } | { ok: false, errors: Record<string,string> }}
 */
export function validateContact(input = {}) {
  const str = (v) => (typeof v === 'string' ? v.trim() : '');
  const value = {
    name: str(input.name),
    email: str(input.email).toLowerCase(),
    website: str(input.website),
    projectType: str(input.projectType) || PROJECT_TYPES[0],
    message: str(input.message),
  };
  const errors = {};
  if (value.name.length < 2) errors.name = 'Please tell us your name.';
  else if (value.name.length > LIMITS.name) errors.name = `Keep your name under ${LIMITS.name} characters.`;
  if (!EMAIL_RE.test(value.email) || value.email.length > LIMITS.email) errors.email = 'Enter a valid email so we can reply.';
  if (value.website.length > LIMITS.website) errors.website = 'That website address is too long.';
  if (!PROJECT_TYPES.includes(value.projectType)) errors.projectType = 'Pick one of the options.';
  if (value.message.length > LIMITS.message) errors.message = `Keep the message under ${LIMITS.message} characters.`;
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, value };
}
