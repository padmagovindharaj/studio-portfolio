import Section from '../ui/Section.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import { TESTIMONIALS } from '../../content/site.js';

export function Testimonial({ quote, name, role, tied, placeholder = true }) {
  return (
    <figure className={tied ? 'tied' : undefined}>
      <blockquote>{quote}</blockquote>
      <figcaption>
        <span>
          {name} · {role}
        </span>
        {placeholder && <span className="mono">Placeholder</span>}
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  return (
    <Section style={{ paddingTop: 0 }} aria-label="What clients say">
      <SectionHeader label="client words" title="What clients say" intro="Real quotes go here once clients and users approve them." />
      <div className="quotes">
        {TESTIMONIALS.map((t, i) => (
          <Testimonial key={i} {...t} />
        ))}
      </div>
    </Section>
  );
}
