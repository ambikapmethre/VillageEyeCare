import { ArrowRight, Clock3, MapPin, MessageSquareText, Phone, Stethoscope } from 'lucide-react';
import { contact, links } from '../data/content.js';
import GlassesMark from './GlassesMark.jsx';

/* Closing card: words and buttons on the left, the doctors' team photo filling the right.
   The sentence comes from the live welcome text; the three facts are already on the site. */
const FACTS = [
  { icon: Clock3, label: 'Over 50 years', sub: 'in Chicago' },
  { icon: MapPin, label: '5 locations', sub: 'across Chicago' },
  { icon: Stethoscope, label: 'Medical &', sub: 'specialty eye care' },
];

export default function AppointmentCTA() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta__card">
          <GlassesMark className="cta__mark" />
          <div className="cta__text">
            <p className="cta__eyebrow">Book your visit</p>
            <h2 id="cta-title" className="cta__title">The personal attention you deserve from a qualified, caring eye doctor.</h2>
            <div className="cta__actions">
              <a className="cta__btn" href={links.appointment} target="_blank" rel="noopener">
                <span>Make an Appointment</span><i aria-hidden="true"><ArrowRight size={19} /></i>
              </a>
              <p className="cta__call">
                <a className="cta__num" href={links.phone}><Phone size={18} aria-hidden="true" />{contact.phoneDisplay}</a>
                <span><a href={links.phone}>Call</a> or <a href={links.sms}><MessageSquareText size={15} aria-hidden="true" />Text</a></span>
              </p>
            </div>
            <ul className="cta__facts">
              {FACTS.map(({ icon: Icon, label, sub }) => (
                <li key={label}><Icon size={17} strokeWidth={1.8} aria-hidden="true" /><span><b>{label}</b> {sub}</span></li>
              ))}
            </ul>
          </div>
          <div className="cta__photo">
            <img
              src="/images/about/team-2000.webp"
              srcSet="/images/about/team-1000.webp 1000w, /images/about/team-2000.webp 2000w"
              sizes="(max-width: 999px) 100vw, 50vw"
              alt="The seven Village Eyecare doctors together in front of the eyewear display"
              width="2000"
              height="1188"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
