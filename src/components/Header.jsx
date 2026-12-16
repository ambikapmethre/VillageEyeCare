import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, CalendarCheck, ChevronDown, Menu, MessageSquareText, Phone, X, ArrowUpRight } from 'lucide-react';
import { contact, links, mainNav } from '../data/content.js';
import './Header.css';

const ext = (item) => (item.external ? { target: '_blank', rel: 'noopener' } : {});

function Logo({ className = '' }) {
  return (
    <a href={links.home} className={`logo ${className}`} aria-label="Village Eyecare home">
      <img src="/images/brand/vce-logo-lg.png" alt="Village Eyecare" width="120" height="48" />
    </a>
  );
}

/* ---------- Desktop dropdown panels ---------- */
function ProductsMega({ item }) {
  const [eyeglasses, sunglasses, ophthalmic, contactLenses, kids, scleral, collection] = item.groups;
  const Group = ({ g, cols = 1 }) => (
    <div className="mega__group">
      <a className="mega__title" href={g.href}>{g.label}</a>
      {g.children.length > 0 && (
        <ul className={cols === 2 ? 'mega__list mega__list--2' : 'mega__list'}>
          {g.children.map((c) => (
            <li key={c.label + c.href}><a href={c.href} {...ext(c)}>{c.label}</a></li>
          ))}
        </ul>
      )}
    </div>
  );
  return (
    <div className="mega">
      <div className="mega__col mega__col--wide"><Group g={eyeglasses} cols={2} /></div>
      <div className="mega__col"><Group g={sunglasses} /></div>
      <div className="mega__col"><Group g={ophthalmic} /></div>
      <div className="mega__col">
        <Group g={contactLenses} />
        <Group g={kids} />
        <Group g={scleral} />
        <a className="mega__title mega__title--ext" href={collection.href} target="_blank" rel="noopener">
          {collection.label} <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

function Dropdown({ item }) {
  return (
    <ul className={`dropdown__list dropdown__list--cols-${item.columns || 1}`}>
      {item.children.map((c) => (
        <li key={c.label}><a href={c.href} {...ext(c)}>{c.label}</a></li>
      ))}
    </ul>
  );
}

function DesktopNav() {
  const [open, setOpen] = useState(null);
  const closeTimer = useRef();
  const btnRefs = useRef({});

  const openNow = (i) => { clearTimeout(closeTimer.current); setOpen(i); };
  const closeSoon = () => { clearTimeout(closeTimer.current); closeTimer.current = setTimeout(() => setOpen(null), 160); };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && open !== null) {
        btnRefs.current[open]?.focus();
        setOpen(null);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <nav className="main-nav" aria-label="Main">
      <ul className="main-nav__list">
        {mainNav.map((item, i) => {
          const isOpen = open === i;
          const id = `menu-${i}`;
          return (
            <li
              key={item.label}
              className={`main-nav__item${item.mega ? ' main-nav__item--mega' : ''}${isOpen ? ' is-open' : ''}`}
              onMouseEnter={() => openNow(i)}
              onMouseLeave={closeSoon}
              onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen((o) => (o === i ? null : o)); }}
            >
              <a className="main-nav__link" href={item.href}>{item.label}</a>
              <button
                type="button"
                ref={(el) => { btnRefs.current[i] = el; }}
                className="main-nav__toggle"
                aria-expanded={isOpen}
                aria-controls={id}
                aria-label={`${item.label} submenu`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <ChevronDown size={14} strokeWidth={2.5} aria-hidden="true" />
              </button>
              <div id={id} className={`dropdown${item.mega ? ' dropdown--mega' : ''}`} hidden={!isOpen}>
                {item.mega ? <ProductsMega item={item} /> : <Dropdown item={item} />}
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/* ---------- Mobile drawer ---------- */
function MobileNav({ open, onClose }) {
  const [expanded, setExpanded] = useState(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const first = panelRef.current?.querySelector('button, a');
    first?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && panelRef.current) {
        const f = panelRef.current.querySelectorAll('a[href], button:not([disabled])');
        const list = [...f].filter((el) => el.offsetParent !== null);
        const firstEl = list[0];
        const lastEl = list[list.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) { e.preventDefault(); lastEl.focus(); }
        else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); firstEl.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', onKey); };
  }, [open, onClose]);

  return (
    <div className={`drawer${open ? ' is-open' : ''}`} aria-hidden={!open} inert={open ? undefined : ''}>
      <div className="drawer__backdrop" onClick={onClose} />
      <div className="drawer__panel" role="dialog" aria-modal="true" aria-label="Site menu" ref={panelRef}>
        <div className="drawer__head">
          <Logo />
          <button type="button" className="drawer__close" onClick={onClose} aria-label="Close menu">
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile">
          <ul className="m-nav">
            {mainNav.map((item, i) => {
              const isOpen = expanded === i;
              return (
                <li key={item.label} className={`m-nav__item${isOpen ? ' is-open' : ''}`}>
                  <div className="m-nav__row">
                    <a href={item.href} className="m-nav__link">{item.label}</a>
                    <button
                      type="button"
                      className="m-nav__toggle"
                      aria-expanded={isOpen}
                      aria-label={`${item.label} submenu`}
                      onClick={() => setExpanded(isOpen ? null : i)}
                    >
                      <ChevronDown size={18} aria-hidden="true" />
                    </button>
                  </div>
                  <div className="m-nav__sub" hidden={!isOpen}>
                    {item.mega ? (
                      item.groups.map((g) => (
                        <div key={g.label} className="m-nav__group">
                          <a href={g.href} className="m-nav__group-title">{g.label}</a>
                          {g.children.length > 0 && (
                            <ul>
                              {g.children.map((c) => (
                                <li key={c.label + c.href}><a href={c.href} {...ext(c)}>{c.label}</a></li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))
                    ) : (
                      <ul>
                        {item.children.map((c) => (
                          <li key={c.label}><a href={c.href} {...ext(c)}>{c.label}</a></li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="drawer__foot">
          <a className="btn btn--primary" href={links.appointment} target="_blank" rel="noopener">
            <CalendarCheck size={18} aria-hidden="true" /> Make an Appointment
          </a>
          <div className="drawer__contact">
            <a href={links.phone}><Phone size={16} aria-hidden="true" /> {contact.phoneDisplay}</a>
            <a href={links.sms}><MessageSquareText size={16} aria-hidden="true" /> Text</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const burgerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = useCallback(() => {
    setMenuOpen(false);
    burgerRef.current?.focus();
  }, []);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container">
        <div className="header-inner">
          <Logo />
          <DesktopNav />
          <div className="header-actions">
            <a className="btn btn--primary header-cta" href={links.appointment} target="_blank" rel="noopener">
              Make an Appointment<i aria-hidden="true"><ArrowRight size={18} /></i>
            </a>
            <a className="header-call" href={links.phone} aria-label={`Call ${contact.phoneDisplay}`}>
              <Phone size={18} aria-hidden="true" />
            </a>
            <button
              ref={burgerRef}
              type="button"
              className="burger"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={24} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      <MobileNav open={menuOpen} onClose={close} />
    </header>
  );
}
