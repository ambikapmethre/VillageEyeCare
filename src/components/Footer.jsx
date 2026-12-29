import { ArrowRight, Building2, CalendarCheck, Clock, Link2, MapPin, MessageSquareText, Phone } from 'lucide-react';
import {
  comingSoon, contact, footer, footerLinks, legalLinks, links, locations, social,
} from '../data/content.js';
import SocialIcon from './SocialIcon.jsx';
import './Footer.css';

const ext = (item) => (item.external ? { target: '_blank', rel: 'noopener' } : {});

/* Laid out as in the client's homepage document: a light footer with brand, every
   location, quick links and booking in columns split by thin lines, then a contact strip. */
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <a href={links.home} className="footer__logo" aria-label="Village Eyecare home">
              <img src="/images/brand/vce-logo-lg.png" alt="Village Eyecare" width="170" height="68" loading="lazy" />
            </a>
            <p className="footer__about">{footer.about}</p>
            <p className="footer__follow">{footer.tagline}</p>
            <ul className="footer__social">
              {social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener" aria-label={`Village Eyecare on ${s.label}`} title={s.label}>
                    <SocialIcon name={s.icon} size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col footer__places">
            <h2 className="footer__title"><MapPin size={22} aria-hidden="true" /> Our Locations</h2>
            <ul>
              {locations.map((l) => (
                <li key={l.name}>
                  <Building2 className="footer__place-icon" size={20} strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <a className="footer__place-name" href={l.page}>{l.name}</a>
                    <address><span>{l.street}</span> <span>{l.city}</span></address>
                    <span className="footer__place-actions">
                      <a className="footer__place-tel" href={l.tel}><Phone size={14} aria-hidden="true" />{l.phone}</a>
                      <a className="footer__place-more" href={l.page}><Clock size={14} aria-hidden="true" />Hours &amp; Directions <ArrowRight size={13} aria-hidden="true" /></a>
                    </span>
                  </div>
                </li>
              ))}
              <li className="footer__soon">
                <Building2 className="footer__place-icon" size={20} strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <span className="footer__place-name">{comingSoon.name}</span>
                  <span className="footer__badge">{comingSoon.status}</span>
                  <p>{comingSoon.text}</p>
                </div>
              </li>
            </ul>
          </div>

          <nav className="footer__col" aria-labelledby="f-quick">
            <h2 id="f-quick" className="footer__title"><Link2 size={22} aria-hidden="true" /> Quick Links</h2>
            <ul className="footer__links">
              {footerLinks.map((l) => <li key={l.label}><a href={l.href} {...ext(l)}>{l.label}</a></li>)}
            </ul>
          </nav>

          <div className="footer__col footer__book">
            <span className="footer__book-icon" aria-hidden="true"><CalendarCheck size={34} strokeWidth={1.5} /></span>
            <a className="footer__cta" href={links.appointment} target="_blank" rel="noopener">
              Make an Appointment <ArrowRight size={18} aria-hidden="true" />
            </a>
            <p className="footer__call">
              Call or text <a href={links.phone}>{contact.phoneDisplay}</a>
              <a className="footer__text" href={links.sms}><MessageSquareText size={15} aria-hidden="true" /> Text us</a>
            </p>
            <a className="footer__billing" href={contact.billingHref}>
              <Phone size={16} aria-hidden="true" /> <span>Billing Questions? Call <b>{contact.billing}</b></span>
            </a>
          </div>
        </div>

        <div className="footer__strip">
          <p>{footer.copyright}</p>
          <ul className="footer__facts">
            <li><span>Billing:</span> <a href={contact.billingHref}>{contact.billing}</a></li>
            <li><span>Fax:</span> {contact.fax}</li>
            <li><span>Email:</span> <a href={`mailto:${contact.email}`}>{contact.email}</a></li>
          </ul>
          <ul className="footer__legal">
            {legalLinks.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
          </ul>
        </div>
      </div>
    </footer>
  );
}
