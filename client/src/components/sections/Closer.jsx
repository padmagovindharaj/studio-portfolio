import Button, { ButtonRow } from '../ui/Button.jsx';

export default function Closer() {
  return (
    <section className="closer" aria-label="Start a project">
      <div className="in">
        <span className="mono label">// start a project</span>
        <h2 style={{ marginTop: 14 }}>
          Let’s turn your idea
          <br />
          into reality.
        </h2>
        <p>
          Tell us what you want to build. After a free discovery call you get a clear plan and timeline, with no lock-in: you own every line of code
          and every account.
        </p>
        <ButtonRow>
          <Button to="/contact">Start a project →</Button>
          <Button to="/contact?type=review" variant="outline">
            Get a free website review
          </Button>
        </ButtonRow>
      </div>
    </section>
  );
}
