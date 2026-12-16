import { ArrowUpRight } from 'lucide-react';

/* Reference (Optilux about.html "Our Doctors"): portrait standing on a
   brand-tint rounded block (80% of the height), name + role centred below,
   small round icon link(s). */
export default function DoctorCard({ doctor }) {
  return (
    <article className="doc">
      <a className="doc__media" href={doctor.href} tabIndex={-1} aria-hidden="true">
        <span className="doc__block" />
        {/* transparent cut-out standing on the tinted block */}
        <img src={doctor.image} alt="" width="640" height="640" loading="lazy" decoding="async" />
      </a>
      <div className="doc__body">
        <h3 className="doc__name"><a href={doctor.href}>{doctor.name}</a></h3>
        <p className="doc__role">{doctor.role}</p>
        <a className="doc__link" href={doctor.href} aria-label={`View ${doctor.name}’s profile`}>
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
