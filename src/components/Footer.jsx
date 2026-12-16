import { CalendarCheck, Mail, MessageSquareText, Phone, Printer, Receipt } from 'lucide-react';
import {
  comingSoon, contact, footer, footerLinks, legalLinks, links, locations, patientResources, social,
} from '../data/content.js';
import SocialIcon from './SocialIcon.jsx';
import './Footer.css';

const ext = (item) => (item.external ? { target: '_blank', rel: 'noopener' } : {});

export default function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <a href={links.home} className="footer__logo" aria-label="Village Eyecare home">
              <img src="/images/brand/vce-logo-lg.png" alt="Village Eyecare" width="140" height="56" loading="lazy" />
            </a>
            <p>
              Village Eyecare is an established optometry practice providing comprehensive eye care in Chicago for over 50 years.
            </p>
            <p className="footer__follow">{footer.tagline}</p>
            <ul className="footer__social">
              {social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener" aria-label={`Village Eyecare on ${s.label}`} data-net={s.icon} title={s.label}>
                    <SocialIcon name={s.icon} size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav className="footer__col" aria-labelledby="f-useful">
            <h2 id="f-useful" className="footer__title">Useful Links</h2>
            <ul className="footer__links">
              {footerLinks.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
            </ul>
          </nav>

          <nav className="footer__col" aria-labelledby="f-patients">
            <h2 id="f-patients" className="footer__title">Patient Tools</h2>
            <ul className="footer__links">
              {patientResources.map((l) => <li key={l.label}><a href={l.href} {...ext(l)}>{l.label}</a></li>)}
            </ul>
          </nav>

          <nav className="footer__col" aria-labelledby="f-locations">
            <h2 id="f-locations" className="footer__title">Locations</h2>
            <ul className="footer__links">
              {locations.map((l) => (
                <li key={l.name}><a href={l.href}>{l.name}</a></li>
              ))}
              <li className="footer__soon">{comingSoon.name} <span>{comingSoon.status}</span></li>
            </ul>
          </nav>

          <div className="footer__col footer__contact">
            <h2 className="footer__title">Contact Us</h2>
            <ul>
              <li>
                <Phone size={18} aria-hidden="true" />
                <span><span className="footer__label">Call</span><a href={links.phone}>{contact.phoneDisplay}</a></span>
              </li>
              <li>
                <MessageSquareText size={18} aria-hidden="true" />
                <span><span className="footer__label">Text</span><a href={links.sms}>{contact.phoneDisplay}</a></span>
              </li>
              <li>
                <Mail size={18} aria-hidden="true" />
                <span><span className="footer__label">Email</span><a href={`mailto:${contact.email}`}>{contact.email}</a></span>
              </li>
              <li>
                <Receipt size={18} aria-hidden="true" />
                <span><span className="footer__label">Billing</span><a href={contact.billingHref}>{contact.billing}</a></span>
              </li>
              <li>
                <Printer size={18} aria-hidden="true" />
                <span><span className="footer__label">Fax</span>{contact.fax}</span>
              </li>
            </ul>
            <a className="btn btn--primary footer__cta" href={links.appointment} target="_blank" rel="noopener">
              <CalendarCheck size={18} aria-hidden="true" /> Make an Appointment
            </a>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>{footer.copyright}</p>
          <ul>
            {legalLinks.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
          </ul>
        </div>
      </div>
    </footer>
  );
}
