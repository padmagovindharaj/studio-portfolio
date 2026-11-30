import Button, { ButtonRow } from '../ui/Button.jsx';
import { SCREEN_SETS } from '../mockups/screenSets.js';

function SubHeading({ children, note }) {
  return (
    <div className="h3s">
      {children} {note && <small>{note}</small>}
    </div>
  );
}

function Facts({ facts }) {
  return (
    <div className="facts">
      {facts.map((f) => (
        <div key={f.label}>
          <span>{f.label}</span>
          <b>
            {f.href ? (
              <a href={f.href} target="_blank" rel="noopener noreferrer">
                {f.value}
              </a>
            ) : (
              f.value
            )}
          </b>
        </div>
      ))}
    </div>
  );
}

function Chapter({ label, title, body, points }) {
  return (
    <div className="chap">
      <span className="mono label">{label}</span>
      <h3>{title}</h3>
      <p>{body}</p>
      <ul>
        {points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </div>
  );
}

/** Full case study page body, driven entirely by the project's `details` record. */
export default function CaseStudy({ project }) {
  const d = project.details;
  const featureCount = d.featureGroups.reduce((n, g) => n + g.items.length, 0);
  const Screens = SCREEN_SETS[d.screens];

  return (
    <div className="cs">
      <div className="in sec">
        <div className="cs-head">
          <div>
            <span className="mono label">// project · {d.category}</span>
            <h2>{project.name}</h2>
          </div>
          <p>{d.summary}</p>
        </div>
        <Facts facts={d.facts} />

        <div className="chapters">
          {d.chapters.map((c) => (
            <Chapter key={c.label} {...c} />
          ))}
        </div>

        <SubHeading note={`${featureCount} features across ${d.featureGroups.length} areas`}>Every feature we shipped</SubHeading>
        <div className="feats">
          {d.featureGroups.map((g) => (
            <div className="fg" key={g.title}>
              <h4>{g.title}</h4>
              <ul>
                {g.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {Screens && (
          <>
            <SubHeading note="Recreated from the live store for this page">Screens</SubHeading>
            <Screens />
          </>
        )}

        <SubHeading>Tech stack</SubHeading>
        <div className="stack">
          {d.stack.map((s) => (
            <span key={s.name}>
              {s.name} <small>{s.role}</small>
            </span>
          ))}
        </div>

        <SubHeading note="Launch facts from the live store">Results</SubHeading>
        <div className="results">
          {d.results.map((r) => (
            <div key={r.label}>
              <b>{r.value}</b>
              <span>{r.label}</span>
            </div>
          ))}
          {d.resultsPending && (
            <div className="add">
              <b>+ Add</b>
              <span>{d.resultsPending}</span>
            </div>
          )}
        </div>

        <ButtonRow>
          {d.liveUrl && <Button to={d.liveUrl}>Visit {d.liveUrl.replace(/^https?:\/\//, '')} ↗</Button>}
          <Button to="/contact" variant="outline">
            Build something like this
          </Button>
        </ButtonRow>
      </div>
    </div>
  );
}
