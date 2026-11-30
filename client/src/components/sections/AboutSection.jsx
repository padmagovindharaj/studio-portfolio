import Braces from '../ui/Braces.jsx';
import Section from '../ui/Section.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import { ABOUT } from '../../content/site.js';

function TeamCard({ code, title, text }) {
  return (
    <div>
      <span className="mono">{code}</span>
      <h4>{title}</h4>
      <p>{text}</p>
    </div>
  );
}

export default function AboutSection() {
  return (
    <Section id="about" aria-label="About us">
      <SectionHeader
        label="who we are"
        title={
          <>
            One team, <Braces>design to deployment</Braces>
          </>
        }
      />
      <div className="about">
        <div className="story">
          {ABOUT.story.map((p, i) => (
            <p key={i}>
              {p.lead && <b>{p.lead}</b>}
              {p.text}
            </p>
          ))}
        </div>
        <div className="team3">
          {ABOUT.teams.map((t) => (
            <TeamCard key={t.title} {...t} />
          ))}
        </div>
      </div>
      <div className="vm">
        <div className="v">
          <h4>Vision</h4>
          <p>{ABOUT.vision}</p>
        </div>
        <div>
          <h4>Mission</h4>
          <ul>
            {ABOUT.mission.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
