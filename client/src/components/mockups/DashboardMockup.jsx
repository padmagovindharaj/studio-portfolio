import BrowserBar from './BrowserBar.jsx';

const BARS = [40, 62, 48, 75, 58, 82, 66, 90];
const MENU = ['Dashboard', 'Transactions', 'Budgets', 'Reports', 'Settings'];

/** Placeholder preview of the expense tracker until real screenshots arrive. */
export default function DashboardMockup({ withSidebar = true }) {
  return (
    <div className="dash" role="img" aria-label="Expense tracker dashboard (placeholder preview)">
      <BrowserBar url="expense tracker · placeholder preview" />
      <div className="db" style={withSidebar ? undefined : { gridTemplateColumns: 'minmax(0,1fr)' }}>
        {withSidebar && (
          <aside>
            <b>EXPENSES</b>
            {MENU.map((m, i) => (
              <span key={m} className={i === 0 ? 'on' : undefined}>
                {m}
              </span>
            ))}
          </aside>
        )}
        <main>
          <div className="kp">
            <div>This month<i /></div>
            <div>Budget left<i style={{ width: '50%' }} /></div>
            <div>Categories<i style={{ width: '35%' }} /></div>
          </div>
          <div className="ch">
            {BARS.map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="rows">
            <i />
            <i style={{ width: '80%' }} />
            <i style={{ width: '65%' }} />
          </div>
          <span className="ph-note">Real screenshots go here</span>
        </main>
      </div>
    </div>
  );
}
