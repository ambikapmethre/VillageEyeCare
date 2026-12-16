/* Homepage option A: the first design */
import HeroSection from './HeroSection.jsx';
import AboutSection from './AboutSection.jsx';
import TestimonialsSection from './TestimonialsSection.jsx';
import ExpertiseSection from './ExpertiseSection.jsx';
import DoctorsSection from './DoctorsSection.jsx';
import LocationsSection from './LocationsSection.jsx';
import FeaturedSection from './FeaturedSection.jsx';
import AppointmentCTA from './AppointmentCTA.jsx';
import css0 from './shared.css?inline';
import css1 from './HeroSection.css?inline';
import css2 from './AboutSection.css?inline';
import css3 from './TestimonialsSection.css?inline';
import css4 from './ExpertiseSection.css?inline';
import css5 from './ServicesOptionB.css?inline';
import css6 from './DoctorsSection.css?inline';
import css7 from './LocationsSection.css?inline';
import css8 from './FeaturedSection.css?inline';
import css9 from './AppointmentCTA.css?inline';
import css10 from './HeroPicker.css?inline';

export const styles = [css0, css1, css2, css3, css4, css5, css6, css7, css8, css9, css10].join('\n');

export default function OptionA() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <TestimonialsSection />
      <ExpertiseSection />
      <DoctorsSection />
      <LocationsSection />
      <FeaturedSection />
      <AppointmentCTA />
    </>
  );
}
