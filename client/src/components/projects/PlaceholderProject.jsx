import DashboardMockup from '../mockups/DashboardMockup.jsx';

/** Project page for work whose details are still being collected (the flagship product). */
export default function PlaceholderProject({ project }) {
  const d = project.details;
  return (
    <div className="in sec project-sec">
      <div className="flag">
        <div>
          <DashboardMockup />
        </div>
        <div>
          <span className="wait">✦ {d.badge}</span>
          <h2>{d.title}</h2>
          <p>{d.body}</p>
          <div className="slots">
            {d.slots.map((s) => (
              <div key={s.label}>
                <b>{s.label}</b>
                <span>{s.hint}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
