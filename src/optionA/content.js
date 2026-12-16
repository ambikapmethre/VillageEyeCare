/* Content of homepage option A: the shared content plus what differs in this design */
import { about as welcome, differentiators as reasons } from '../data/content.js';

export * from '../data/content.js';

const SITE = 'https://villageeyecare.net';

export const hero = {
  title: ['Your Vision,', 'Our Priority'],
  lead: 'An established optometry practice providing comprehensive eye care in Chicago for over 50 years.',
  image: '/images/hero/optical-shop.webp',
  imageAlt: 'A smiling Village Eyecare optometrist in front of shelves of designer eyeglass frames',
};

/* Hero photos to choose from: 'full' = full-bleed, 'split' = photo on the right */
export const heroOptions = [
  { id: 'optical-shop', label: 'Optical shop (Dr. Lee)', src: '/images/hero/optical-shop.webp', w: 1280, h: 853, mode: 'full', shade: 'plain', alt: hero.imageAlt },
  { id: 'eye-exam', label: 'Eye exam', src: '/images/hero/option-eye-exam.webp', w: 1062, h: 668, mode: 'split', pos: '60% 30%', shade: 'light', alt: 'A Village Eyecare optometrist examining a patient’s eyes with a slit lamp' },
  { id: 'urgent-care', label: 'Eye exam room (new photo)', src: '/images/hero/eye-exam-room.webp', w: 1920, h: 1280, mode: 'split', pos: '50% 40%', alt: 'A Village Eyecare optometrist examining a patient at the slit lamp' },
  { id: 'contact-lens', label: 'Contact lens', src: '/images/hero/option-contact-lens.webp', w: 982, h: 668, mode: 'split', pos: '70% 40%', alt: 'Close-up of a contact lens being placed on an eye' },
  { id: 'premium-lenses', label: 'Premium lenses', src: '/images/hero/option-premium-lenses.webp', w: 742, h: 668, mode: 'split', pos: '50% 20%', alt: 'A smiling woman wearing eyeglasses' },
  { id: 'same-day', label: 'Same-day eyeglasses', src: '/images/hero/option-same-day.webp', w: 742, h: 668, mode: 'split', pos: '45% 20%', alt: 'A smiling woman holding up a pair of eyeglasses' },
];

export const about = {
  ...welcome,
  title: 'The finest in optometry services, with the personal attention you deserve',
  image: '/images/about/eye-exam-room.webp',
  imageAlt: 'A Village Eyecare optometrist examining a patient’s eyes with a slit lamp',
};

export const differentiators = reasons.map((d) =>
  d.id === 'keratoconus' ? { ...d, image: '/images/features/keratoconus.webp' } : d);

export const banners = [
  {
    title: 'Our Five Locations in Chicago',
    list: ['University Village', 'South Loop', 'Hyde Park', 'Wicker Park', 'Edgewater'],
    href: `${SITE}/locations/`,
    photo: { src: '/images/featured/locations.webp', w: 584, h: 435, fit: 'photo' },
  },
  {
    title: 'Your Vision, Our Priority',
    text: 'We offer Comprehensive Eye Exams, Designer Eyewear & Contact Lenses',
    href: `${SITE}/eye-care/eye-examinations/`,
    photo: { src: '/images/featured/vision.webp', w: 634, h: 502, fit: 'bleed' },
  },
  {
    title: 'Love Your Look, Enhance Your Vision',
    text: 'Experience superior vision with our premium lenses, featuring cutting-edge lens technologies for clarity and comfort to fit your unique life and style.',
    href: `${SITE}/eyewear/eyeglasses-chicago/`,
    photo: { src: '/images/featured/premium-lenses.webp', w: 468, h: 506, fit: 'cutout' },
  },
  {
    title: 'Specialized Contact Lenses',
    text: 'Clear vision, expert care and premium contact lenses',
    href: `${SITE}/eyewear/contact-lenses-chicago/`,
    photo: { src: '/images/featured/contact-lens.webp', w: 539, h: 506, fit: 'bleed' },
  },
  {
    title: 'Urgent Eyecare',
    text: 'Same-day urgent eye care appointments available. Receive emergency care when you need it!',
    href: `${SITE}/eye-care/urgent-eye-care/`,
    photo: { src: '/images/featured/urgent.webp', w: 604, h: 519, fit: 'cutout' },
  },
  {
    title: 'Most Major Insurances Accepted',
    text: 'We make quality eyecare accessible and hassle-free. Discover how we can help you maximize your insurance!',
    logos: {
      src: '/images/featured/insurance-logos.webp', w: 336, h: 49,
      alt: 'United Healthcare, BlueCross BlueShield, Medicare.gov, EyeMed, VSP Vision, Cigna, Humana, Aetna, Davis Vision',
    },
    href: `${SITE}/resources/vision-insurance/`,
    photo: { src: '/images/featured/insurance.webp', w: 365, h: 334, fit: 'blend' },
  },
  {
    title: 'Same-Day Eyeglasses',
    text: 'Get your perfect pair of glasses on the same day at Village Eyecare—because your vision can’t wait! Experience quick, quality service customized just for you',
    href: `${SITE}/same-day-glasses/`,
    photo: { src: '/images/featured/same-day.webp', w: 749, h: 560, fit: 'blend' },
  },
];
