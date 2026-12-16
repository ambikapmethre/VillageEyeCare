import { useEffect, useState } from 'react';
import { ArrowUp, CalendarCheck, Phone } from 'lucide-react';
import { contact, links } from '../data/content.js';
import './FloatingActions.css';

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button
      type="button"
      className={`to-top${show ? ' is-visible' : ''}`}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <ArrowUp size={20} aria-hidden="true" />
    </button>
  );
}

/* Mobile-only appointment bar so booking and calling stay one tap away. */
export function MobileActionBar() {
  return (
    <div className="m-bar" role="region" aria-label="Quick actions">
      <a href={links.phone} className="m-bar__call">
        <Phone size={18} aria-hidden="true" /> <span>Call</span>
        <span className="sr-only"> {contact.phoneDisplay}</span>
      </a>
      <a href={links.appointment} className="m-bar__book" target="_blank" rel="noopener">
        <CalendarCheck size={18} aria-hidden="true" /> Make an Appointment
      </a>
    </div>
  );
}
