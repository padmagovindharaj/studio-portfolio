import { useState } from 'react';
import FormField from './FormField.jsx';
import { api } from '../../api/client.js';
import { LIMITS, PROJECT_TYPES, validateContact } from '../../../../shared/contact.js';

const EMPTY = { name: '', email: '', website: '', projectType: PROJECT_TYPES[0], message: '', company: '' };

/** Enquiry form: validates in the browser with the same rules as the API, then POSTs to /api/contact. */
export default function ContactForm({ initialType }) {
  const [values, setValues] = useState(() => ({ ...EMPTY, projectType: PROJECT_TYPES.includes(initialType) ? initialType : EMPTY.projectType }));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const set = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  async function onSubmit(e) {
    e.preventDefault();
    const check = validateContact(values);
    if (!check.ok) {
      setErrors(check.errors);
      setStatus({ state: 'error', message: 'Please check the highlighted fields.' });
      return;
    }
    setStatus({ state: 'sending', message: 'Sending…' });
    try {
      await api.sendEnquiry({ ...check.value, company: values.company });
      setValues(EMPTY);
      setErrors({});
      setStatus({ state: 'sent', message: `Thanks, ${check.value.name.split(' ')[0]}. We will reply within 24 hours.` });
    } catch (err) {
      if (err.details) setErrors(err.details);
      setStatus({ state: 'error', message: err.message });
    }
  }

  const sending = status.state === 'sending';

  return (
    <form className="cform" noValidate onSubmit={onSubmit}>
      <div className="frow">
        <FormField label="Your name" name="name" autoComplete="name" placeholder="Priya Sharma" required maxLength={LIMITS.name} value={values.name} onChange={set('name')} error={errors.name} />
        <FormField label="Email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required maxLength={LIMITS.email} value={values.email} onChange={set('email')} error={errors.email} />
      </div>
      <FormField label="Current website (optional)" name="website" placeholder="yourcompany.com" maxLength={LIMITS.website} value={values.website} onChange={set('website')} error={errors.website} />
      <FormField label="What do you need?" as="select" name="projectType" options={PROJECT_TYPES} value={values.projectType} onChange={set('projectType')} error={errors.projectType} />
      <FormField
        label="About your project"
        as="textarea"
        name="message"
        rows={4}
        maxLength={LIMITS.message}
        placeholder="Tell us about your idea or business, and what you want to build."
        value={values.message}
        onChange={set('message')}
        error={errors.message}
      />
      {/* Honeypot for bots: hidden from people and screen readers. */}
      <input className="hp" type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" value={values.company} onChange={set('company')} />
      <button type="submit" className="fbtn" disabled={sending}>
        {sending ? 'Sending…' : 'Send enquiry'}
      </button>
      <p className={`fnote ${status.state}`} role="status" aria-live="polite">
        {status.message}
      </p>
    </form>
  );
}
