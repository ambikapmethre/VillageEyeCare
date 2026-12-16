import { ArrowUpRight } from 'lucide-react';

export default function ServiceCard({ item }) {
  return (
    <a className="s-card" href={item.href}>
      <span className="s-card__media">
        <img src={item.image} alt="" width="356" height="205" loading="lazy" decoding="async" />
      </span>
      <span className="s-card__panel">
        <span className="s-card__arrow" aria-hidden="true"><ArrowUpRight size={26} strokeWidth={1.75} /></span>
        <h3 className="s-card__title">{item.title}</h3>
        <p className="s-card__text">{item.text}</p>
      </span>
    </a>
  );
}
