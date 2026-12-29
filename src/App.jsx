import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import { BackToTop, MobileActionBar } from './components/FloatingActions.jsx';
import HomePage, { styles } from './optionB/index.jsx';
import { useReveal } from './hooks/useReveal.js';

export default function App() {
  useReveal();
  return (
    <div className="vce">
      <style>{styles}</style>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <HomePage />
      </main>
      <Footer />
      <BackToTop />
      <MobileActionBar />
    </div>
  );
}
