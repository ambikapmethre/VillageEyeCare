import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { doctors, links } from '../data/content.js';
import DoctorCard from './DoctorCard.jsx';

/* Doctors per page follows the grid: 4 desktop, 3 tablet, 2 phone */
const perPageFor = (w) => (w >= 1024 ? 4 : w >= 768 ? 3 : 2);

function usePerPage() {
  const [per, setPer] = useState(() => perPageFor(window.innerWidth));
  useEffect(() => {
    const onResize = () => setPer(perPageFor(window.innerWidth));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return per;
}

export default function DoctorsSection() {
  const per = usePerPage();
  const pages = Math.ceil(doctors.length / per);
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(1);
  const touch = useRef(null);

  useEffect(() => { if (page > pages - 1) setPage(pages - 1); }, [pages, page]);

  const go = (p) => {
    const next = Math.max(0, Math.min(pages - 1, p));
    if (next === page) return;
    setDir(next > page ? 1 : -1);
    setPage(next);
  };

  const start = page * per;
  const end = Math.min(start + per, doctors.length);

  const onTouchStart = (e) => { touch.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touch.current == null) return;
    const dx = e.changedTouches[0].clientX - touch.current;
    if (Math.abs(dx) > 50) go(page + (dx < 0 ? 1 : -1));
    touch.current = null;
  };

  return (
    <section className="section doctors" aria-labelledby="doctors-title">
      <div className="container">
        <div className="doctors__head">
          <div>
            <p className="doctors__eyebrow reveal">Our Doctors</p>
            <h2 id="doctors-title" className="reveal">Experienced. Compassionate. Focused on You.</h2>
          </div>
          <p className="reveal" style={{ '--d': '.08s' }}>A team of highly trained optometrists providing comprehensive, medical, and specialty eye care for you and your family.</p>
        </div>

        <div className="doctors__viewport reveal" style={{ '--d': '.12s' }} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <ul id="doctors-grid" key={`${page}-${per}`} className={`doctors__grid doctors__grid--${dir > 0 ? 'next' : 'prev'}`}>
            {doctors.map((d, i) => (
              <li key={d.name} hidden={i < start || i >= end} style={{ '--i': i - start }}>
                <DoctorCard doctor={d} />
              </li>
            ))}
          </ul>
        </div>

        <div className="doctors__foot reveal">
          <a className="btn btn--primary" href={links.doctors}>
            Meet our doctors <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        {pages > 1 && (
          <nav className="doctors__pager" aria-label="Doctors pages">
            <button type="button" className="pager__arrow" onClick={() => go(page - 1)} disabled={page === 0} aria-label="Previous doctors" aria-controls="doctors-grid">
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
            <ol className="pager__dots">
              {Array.from({ length: pages }, (_, p) => (
                <li key={p}>
                  <button
                    type="button"
                    className="pager__dot"
                    onClick={() => go(p)}
                    aria-current={p === page ? 'page' : undefined}
                    aria-label={`Page ${p + 1} of ${pages}`}
                    aria-controls="doctors-grid"
                  />
                </li>
              ))}
            </ol>
            <button type="button" className="pager__arrow" onClick={() => go(page + 1)} disabled={page === pages - 1} aria-label="Next doctors" aria-controls="doctors-grid">
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </nav>
        )}
        </div>
        <p className="sr-only" aria-live="polite">
          Showing {start + 1}–{end} of {doctors.length} doctors
        </p>

      </div>
    </section>
  );
}
