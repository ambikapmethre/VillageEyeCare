/* Homepage option B: the "into focus" design */
import Hero from './Hero.jsx';
import AboutSection from './AboutSection.jsx';
import ServicesSection from './ServicesSection.jsx';
import DoctorsSection from './DoctorsSection.jsx';
import TestimonialsSection from './TestimonialsSection.jsx';
import LocationsSection from './LocationsSection.jsx';
import AppointmentCTA from './AppointmentCTA.jsx';
import css0 from './HeroSection.css?inline';
import css1 from './AboutSection.css?inline';
import css2 from './ServicesSection.css?inline';
import css4 from './DoctorsSection.css?inline';
import css5 from './TestimonialsSection.css?inline';
import css6 from './LocationsSection.css?inline';
import css7 from './AppointmentCTA.css?inline';
import cssStudio from './HeroStudio.css?inline';
import cssSlides from './HeroSlides.css?inline';
import cssHero from './Hero.css?inline';

export const styles = [cssHero, cssSlides, cssStudio, css0, css1, css2, css4, css5, css6, css7].join('\n');

export default function OptionB() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <DoctorsSection />
      <TestimonialsSection />
      <LocationsSection />
      <AppointmentCTA />
    </>
  );
}
