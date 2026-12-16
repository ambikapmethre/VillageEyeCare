import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import { BackToTop, MobileActionBar } from './components/FloatingActions.jsx';
import OptionSwitch from './components/OptionSwitch.jsx';
import OptionA, { styles as stylesA } from './optionA/index.jsx';
import OptionB, { styles as stylesB } from './optionB/index.jsx';
import { useReveal } from './hooks/useReveal.js';

/* Two complete homepage designs for review. Only the chosen one (and only its
   styles) is on the page. Once one is approved, delete the other folder,
   OptionSwitch and the switching code below. */
const OPTIONS = {
  a: { Page: OptionA, styles: stylesA },
  b: { Page: OptionB, styles: stylesB },
};
const SECTIONS = ['hero', 'about', 'services', 'featured', 'doctors', 'testimonials', 'locations', 'cta'];

const fromUrl = () => {
  const id = new URLSearchParams(window.location.search).get('option');
  return OPTIONS[id] ? id : 'b';
};

export default function App() {
  const [option, setOption] = useState(fromUrl);
  const keep = useRef(null);
  const { Page, styles } = OPTIONS[option];

  const choose = (id) => {
    if (id === option) return;
    /* remember which section is in view, so the same one shows after switching */
    const mid = window.innerHeight * 0.4;
    keep.current = SECTIONS.find((s) => {
      const r = document.querySelector(`main > .${s}`)?.getBoundingClientRect();
      return r && r.top <= mid && r.bottom > mid;
    });
    const url = new URL(window.location.href);
    url.searchParams.set('option', id);
    window.history.replaceState(null, '', url);
    setOption(id);
  };

  useLayoutEffect(() => {
    if (!keep.current) return;
    const el = document.querySelector(`main > .${keep.current}`);
    const top = keep.current === 'hero' || !el ? 0 : el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top, behavior: 'instant' });
    keep.current = null;
  }, [option]);

  useReveal(option);

  useEffect(() => {
    document.documentElement.dataset.option = option;
  }, [option]);

  return (
    <div className="vce">
      <style>{styles}</style>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" key={option}>
        <Page />
      </main>
      <Footer />
      <BackToTop />
      <MobileActionBar />
      <OptionSwitch value={option} onChange={choose} />
    </div>
  );
}
