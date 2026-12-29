import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, CalendarCheck, ChevronDown, MapPin, Menu, MessageSquareText, Phone, X } from 'lucide-react';
import { comingSoon, contact, links, locations, mainNav } from '../data/content.js';
import './Header.css';

const ext = (item) => (item.external ? { target: '_blank', rel: 'noopener' } : {});

function Logo({ className = '' }) {
  return (
    <a href={links.home} className={`logo ${className}`} aria-label="Village Eyecare home">
      <img src="/images/brand/vce-logo-lg.png" alt="Village Eyecare" width="120" height="48" />
    </a>
  );
}

/* ---------- Desktop dropdown panel: photo card + grouped links ---------- */
function MegaPanel({ item }) {
  return (
    <div className="mega">
      <a className="mega__card" href={item.href}>
        <img src={item.card.image} alt="" style={{ objectPosition: item.card.pos }} loading="lazy" decoding="async" />
        <span className="mega__card-title">{item.card.title}<i aria-hidden="true"><ArrowUpRight size={16} /></i></span>
      </a>
      {item.places ? (
        <ul className="mega__places">
          {locations.map((l) => (
            <li key={l.name}>
              <a href={l.page} title={l.title}>
                <MapPin size={18} aria-hidden="true" />
                <span><strong>{l.name}</strong>{l.street}<em>{l.phone}</em></span>
              </a>
            </li>
          ))}
          <li className="mega__soon">
            <span><MapPin size={18} aria-hidden="true" />
              <span><strong>{comingSoon.name}</strong><b>{comingSoon.status}</b></span>
            </span>
          </li>
        </ul>
      ) : (
        <div className={`mega__groups mega__groups--${item.groups.length}`}>
          {item.groups.map((g) => (
            <div key={g.title} className="mega__group">
              <p className="mega__title">{g.title}</p>
              <ul className="mega__list">
                {g.links.map((c) => (
                  <li key={c.label}>
                    <a href={c.href} className={c.more ? 'is-more' : undefined} {...ext(c)}>
                      {c.label}{c.more && <ArrowRight size={14} aria-hidden="true" />}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      <div className="mega__foot">
        <span>Questions? Call or text <a href={links.phone}>{contact.phoneDisplay}</a></span>
        <a className="mega__book" href={links.appointment} target="_blank" rel="noopener">
          Make an Appointment <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </div>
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
              className={`main-nav__item${isOpen ? ' is-open' : ''}`}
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
              <div id={id} className="dropdown" hidden={!isOpen}>
                <MegaPanel item={item} />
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
                    {item.places ? (
                      <ul>
                        {locations.map((l) => <li key={l.name}><a href={l.page}>{l.name}</a></li>)}
                        <li><span className="m-nav__soon">{comingSoon.name} <b>{comingSoon.status}</b></span></li>
                      </ul>
                    ) : (
                      item.groups.map((g) => (
                        <div key={g.title} className="m-nav__group">
                          <p className="m-nav__group-title">{g.title}</p>
                          <ul>
                            {g.links.map((c) => <li key={c.label}><a href={c.href} {...ext(c)}>{c.label}</a></li>)}
                          </ul>
                        </div>
                      ))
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
          <div className="header-top">
            <p className="header-phone">
              <a className="header-phone__num" href={links.phone}>{contact.phoneDisplay}</a>
              <span className="call-text">
                <a href={links.phone}><Phone size={16} aria-hidden="true" />Call</a> or <a href={links.sms}><MessageSquareText size={16} aria-hidden="true" />Text</a>
              </span>
            </p>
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
          <DesktopNav />
        </div>
      </div>
      <MobileNav open={menuOpen} onClose={close} />
    </header>
  );
}
