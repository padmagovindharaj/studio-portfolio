import Photo from '../ui/Photo.jsx';
import ConceptArt from './ConceptArt.jsx';
import DashboardMockup from './DashboardMockup.jsx';
import GrowthArt from './GrowthArt.jsx';

/** Picks the visual for a work card from its `art` record (stored in the DB). */
export default function ProjectArt({ art = {}, title }) {
  switch (art.kind) {
    case 'image':
      return <Photo name={art.image} label={title} />;
    case 'dashboard':
      return (
        <div className="ph art-dash">
          <div>
            <DashboardMockup />
          </div>
        </div>
      );
    case 'growth':
      return <GrowthArt />;
    case 'fashion':
    case 'food':
      return <ConceptArt kind={art.kind} />;
    default:
      return (
        <div className="ph">
          <span>Your project here</span>
        </div>
      );
  }
}
