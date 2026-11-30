import { TopBand } from '../components/layout/SiteLayout.jsx';
import AboutSection from '../components/sections/AboutSection.jsx';
import Closer from '../components/sections/Closer.jsx';
import Hero from '../components/sections/Hero.jsx';
import Testimonials from '../components/sections/Testimonials.jsx';
import WorkSection from '../components/sections/WorkSection.jsx';
import Marquee from '../components/ui/Marquee.jsx';
import { MARQUEE } from '../content/site.js';

export default function HomePage() {
  return (
    <>
      <TopBand glow after={<Marquee items={MARQUEE} />}>
        <Hero />
      </TopBand>
      <main id="main">
        <WorkSection />
        <AboutSection />
        <Testimonials />
        <Closer />
      </main>
    </>
  );
}
