import { CalendarCheck } from 'lucide-react';
import { links } from './content.js';

/* Reference: full-width primary-colour band, heading left, single outline button right.
   Heading uses the existing banner message “Your Vision, Our Priority”. */
export default function AppointmentCTA() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="container cta__inner">
        <h2 id="cta-title" className="cta__title reveal">Your vision, our priority.</h2>
        <div className="cta__actions reveal" style={{ '--d': '.12s' }}>
          <a className="btn btn--outline" href={links.appointment} target="_blank" rel="noopener">
            <CalendarCheck size={18} aria-hidden="true" /> Make an Appointment
          </a>
        </div>
      </div>
    </section>
  );
}
