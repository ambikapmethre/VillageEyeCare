import { ArrowUpRight, CircleDot, Droplets, Eye, Glasses, ScanEye, Aperture } from 'lucide-react';

/* Option B — after Noovo (details.so/inspo/noovolife-ahz74g): photo-led card
   with a frosted category label and a round icon badge. Photos are shown at
   their own 356:205 ratio so the 356px source files stay sharp. */
const ICONS = {
  keratoconus: Eye,
  ortho: CircleDot,
  'dry-eye': Droplets,
  testing: ScanEye,
  eyewear: Glasses,
  lenses: Aperture,
};
/* Labels reuse the section's own wording: specialty care, advanced testing, designer eyewear */
const LABELS = {
  keratoconus: 'Specialty care',
  ortho: 'Specialty care',
  'dry-eye': 'Specialty care',
  testing: 'Advanced testing',
  eyewear: 'Designer eyewear',
  lenses: 'Designer eyewear',
};

export default function ServiceCardB({ item, index }) {
  const Icon = ICONS[item.id] || Eye;
  return (
    <a className="sb-card" href={item.href}>
      <span className="sb-card__media">
        <img src={item.image} alt="" width="356" height="205" loading="lazy" decoding="async" />
        <span className="sb-card__label">{LABELS[item.id]}</span>
      </span>
      <span className="sb-card__badge" aria-hidden="true"><Icon size={26} strokeWidth={1.8} /></span>
      <span className="sb-card__body">
        <h3 className="sb-card__title">{item.title}</h3>
        <span className="sb-card__text">{item.text}</span>
        <span className="sb-card__foot">
          <span className="sb-card__more">
            <span className="sb-card__num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            Learn more
          </span>
          <span className="sb-card__arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
        </span>
      </span>
    </a>
  );
}
