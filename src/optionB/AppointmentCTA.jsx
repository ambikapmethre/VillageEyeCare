import { ArrowRight, MessageSquareText, Phone } from 'lucide-react';
import { contact, links } from '../data/content.js';
import GlassesMark from './GlassesMark.jsx';

/* Closing band: text left, the doctors' team photo right; the sentence comes from
   the live welcome text */
export default function AppointmentCTA() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <GlassesMark className="cta__mark" />
      <div className="cta__text">
        <h2 id="cta-title" className="cta__title reveal">The personal attention you deserve from a qualified, caring eye doctor.</h2>
        <div className="cta__actions reveal" style={{ '--d': '.12s' }}>
          <a className="hs__cta cta__btn" href={links.appointment} target="_blank" rel="noopener">
            <span>Make an Appointment</span><i aria-hidden="true"><ArrowRight size={20} /></i>
          </a>
          <p className="hs__call cta__call">
            <a href={links.phone}>{contact.phoneDisplay}</a>
            <span className="call-text"><a href={links.phone}><Phone size={17} aria-hidden="true" />Call</a> or <a href={links.sms}><MessageSquareText size={17} aria-hidden="true" />Text</a></span>
          </p>
        </div>
      </div>
      <div className="cta__photo reveal" style={{ '--d': '.1s' }}>
        <img
          src="/images/about/team-2000.webp"
          srcSet="/images/about/team-1000.webp 1000w, /images/about/team-2000.webp 2000w"
          sizes="(max-width: 999px) 100vw, 60vw"
          alt="The seven Village Eyecare doctors together in front of the eyewear display"
          width="2000"
          height="1188"
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}
