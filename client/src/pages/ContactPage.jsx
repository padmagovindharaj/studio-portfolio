import { useSearchParams } from 'react-router';
import { TopBand } from '../components/layout/SiteLayout.jsx';
import ContactChannels from '../components/contact/ContactChannels.jsx';
import ContactForm from '../components/contact/ContactForm.jsx';
import Faq from '../components/contact/Faq.jsx';
import { CONTACT_CHANNELS, FAQ } from '../content/site.js';

const TYPE_SHORTCUTS = { review: 'A free website review' };

export default function ContactPage() {
  const [params] = useSearchParams();
  const initialType = TYPE_SHORTCUTS[params.get('type')];

  return (
    <>
      <TopBand />
      <main id="main" className="in sec contact-page">
        <div className="contact">
          <div className="cl">
            <span className="mono label">// contact</span>
            <h1 className="h2" style={{ marginTop: 12 }}>
              Let’s talk about your project
            </h1>
            <ContactChannels channels={CONTACT_CHANNELS} />
            <Faq items={FAQ} />
          </div>
          <div className="cr">
            <ContactForm initialType={initialType} />
          </div>
        </div>
      </main>
    </>
  );
}
