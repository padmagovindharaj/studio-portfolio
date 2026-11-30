import { TopBand } from '../components/layout/SiteLayout.jsx';
import Button, { ButtonRow } from '../components/ui/Button.jsx';

export default function NotFoundPage() {
  return (
    <>
      <TopBand />
      <main id="main" className="in sec state">
        <span className="mono label">// 404</span>
        <h1 className="h2">This page doesn’t exist</h1>
        <ButtonRow>
          <Button to="/">Back to home</Button>
          <Button to="/#work" variant="outline">
            See our work
          </Button>
        </ButtonRow>
      </main>
    </>
  );
}
