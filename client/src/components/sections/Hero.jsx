import Braces from '../ui/Braces.jsx';
import Button, { ButtonRow } from '../ui/Button.jsx';
import DashboardMockup from '../mockups/DashboardMockup.jsx';
import RudhoBrowser from '../mockups/RudhoBrowser.jsx';
import { HERO } from '../../content/site.js';

export default function Hero() {
  return (
    <div className="hero">
      <div>
        <span className="chip">
          <i />
          {HERO.chip}
        </span>
        <h1>
          <span className="g">We build digital solutions that</span>{' '}
          <Braces>
            <span className="g">move businesses</span>
          </Braces>{' '}
          <span className="g">forward.</span>
        </h1>
        <p>{HERO.intro}</p>
        <div className="doing">
          <b>What we do</b>
          {HERO.doing.map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        <ButtonRow>
          <Button to="/#work">See our work ↓</Button>
          <Button to="/contact" variant="outline">
            Let’s turn your idea into reality
          </Button>
        </ButtonRow>
      </div>
      <div className="stagebox">
        <DashboardMockup />
        <RudhoBrowser style={{ width: '62%', margin: '-40px 0 0 auto', position: 'relative' }} />
        <div className="tagf t1">
          <b>●</b> Web apps · Websites · Stores
        </div>
      </div>
    </div>
  );
}
