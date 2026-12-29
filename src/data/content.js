/*
 * Village Eyecare homepage content.
 * Source of truth: the live homepage at https://villageeyecare.net/ (captured 2026-12-10).
 * Copy is reproduced verbatim; only casing / line-breaking has been adjusted for layout.
 */

const SITE = 'https://villageeyecare.net';

export const links = {
  home: `${SITE}/`,
  appointment: 'https://appointments.prod.barti.com/request?org=a4e80777-1621-45e1-acf7-1ba0ee321dfc',
  phone: 'tel:3124710058',
  sms: 'sms:3124710058',
  registration:
    'https://docs.google.com/forms/d/e/1FAIpQLSf8xx0sTueKAfTGDMqYuGT0dZAPiB9wFjPMuflvixyi_luD2g/viewform?usp=sharing',
  orderContacts: 'https://villageeyecare.lensferry.com/login/',
  collection: 'https://shop.villageeyecare.net/',
  referral: `${SITE}/referral/`,
  locations: `${SITE}/locations/`,
  doctors: `${SITE}/about-us/our-doctors/`,
  testimonials: `${SITE}/testimonials/`,
};

export const contact = {
  phoneDisplay: '312-471-0058',
  billing: '(312) 262-7345',
  billingHref: 'tel:3122627345',
  fax: '(773) 743-1221',
  email: 'info@villageeyecare.com',
};

/* ---------- Navigation: the six menus from the client's homepage document
   (Website Homepage changes, Dec 2026). Every link goes to a page that exists on
   the live site; items from the document with no live page yet are left out
   (IPL, RF, Demodex, Ocular Aesthetics, LUMA Eyewear, Request Records,
   Payment Options). ---------- */
const L = (label, path, external) => ({ label, href: external ? path : `${SITE}${path}`, ...(external ? { external: true } : {}) });
export const mainNav = [
  {
    label: 'About Us',
    href: `${SITE}/about-us/`,
    card: { title: 'About Village Eyecare', image: '/images/about/dr-sood-dr-sarai-2026.webp', pos: '50% 30%' },
    groups: [
      { title: 'Our Practice', links: [L('Our Story', '/optometrist-chicago/#ourstory'), L('Why Village Eyecare', '/about-us/'), L('Technology & Innovation', '/eye-care/eye-tech/'), L('Testimonials', '/testimonials/')] },
      { title: 'Meet Our Team', links: [L('Our Optometrists', '/about-us/our-doctors/'), L('Our Team', '/about-us/our-team/')] },
      { title: 'Careers', links: [L('Join Our Team', '/jobs')] },
      { title: 'News & Updates', links: [L('Practice News', '/news/'), L('Blog', '/blog/'), L('Photo Gallery', '/news/photo-gallery/'), L('Community Involvement', '/news/organizations-partners/')] },
    ],
  },
  {
    label: 'Eye Care',
    href: `${SITE}/eye-care/`,
    card: { title: 'Comprehensive Eye Care', image: '/images/features/advanced-testing-room.webp', pos: '50% 50%' },
    groups: [
      { title: 'Routine & Medical Care', links: [L('Comprehensive Eye Exams', '/eye-care/eye-examinations/'), L('Pediatric Eye Care', '/eye-care/pediatric-eye-exams/'), L('Diabetic Eye Care', '/patient-education/diabetic-retinopathy/'), L('Urgent Eye Care', '/eye-care/urgent-eye-care/'), L('Laser Vision Correction', '/eye-care/laser-vision-correction/')] },
      { title: 'Eye Conditions', links: [L('Glaucoma', '/patient-education/glaucoma/'), L('Cataracts', '/patient-education/cataracts/'), L('Macular Degeneration', '/patient-education/macular-degeneration/'), L('Dry Eye', '/patient-education/dry-eye-syndrome/'), { ...L('Eye Conditions A–Z', '/patient-education/'), more: true }] },
      { title: 'Diagnostic Testing', links: [L('OCT (Retinal Imaging)', '/eye-care/eye-tech/'), L('Visual Field Testing', '/eye-care/eye-tech/'), L('Corneal Topography', '/eye-care/eye-tech/'), L('Retinal Camera', '/eye-care/eye-tech/'), { ...L('All Diagnostic Services', '/eye-care/eye-tech/'), more: true }] },
    ],
  },
  {
    label: 'Specialty Clinics',
    href: `${SITE}/eye-care/`,
    card: { title: 'Specialty Clinics', image: '/images/features/keratoconus-exam.webp', pos: '50% 40%' },
    groups: [
      { title: 'Dry Eye & Ocular Surface', links: [L('Dry Eye Treatment', '/eye-care/dry-eye-treatment/'), L('Meibomian Gland Dysfunction', '/patient-education/meibomian-gland-dysfunction/'), L('LipiFlow Thermal Pulsation', '/patient-education/lipiflow-thermal-pulsation/'), L('Blepharitis', '/patient-education/blepharitis/')] },
      { title: 'Advanced Vision Care', links: [L('Keratoconus Care', '/eye-care/keratoconus/'), L('Scleral Lenses', '/scleral-lenses/'), L('Specialty Contact Lenses', '/eye-care/contact-lens-fittings/'), L('Myopia Management', '/myopia-control/'), L('Orthokeratology', '/orthokeratology/')] },
    ],
  },
  {
    label: 'Eyewear & Contacts',
    href: `${SITE}/eyewear/`,
    card: { title: 'Eyewear & Contacts', image: '/images/features/designer-sunglasses.webp', pos: '50% 50%' },
    groups: [
      { title: 'Eyewear', links: [L('Designer Frames', '/eyewear/designer-eyewear/'), L('Village Eyewear', '/eyewear/designer-eyewear/village-eyewear/'), L('Sunglasses', '/eyewear/designer-sunglasses/'), L('Kids Eyeglasses', '/eyewear/kids-eyeglasses/'), L('Same-Day Glasses', '/same-day-glasses/'), { ...L('Shop Our Collection', 'https://shop.villageeyecare.net/', true), more: true }] },
      { title: 'Lenses', links: [L('Progressive Lenses', '/eyewear/eyeglasses-chicago/progressive-lenses/'), L('Digital Lenses', '/eyewear/eyeglasses-chicago/digital-lenses/'), L('Computer Lenses', '/eyewear/eyeglasses-chicago/computer-lenses/'), L('Blue Light Protection', '/eyewear/eyeglasses-chicago/blue-protect-lenses/'), L('High-Index Lenses', '/eyewear/eyeglasses-chicago/hi-index-lenses/'), { ...L('All Lenses', '/eyewear/eyeglasses-chicago/'), more: true }] },
      { title: 'Contact Lenses', links: [L('Daily & Monthly Lenses', '/eyewear/contact-lenses-chicago/'), L('Specialty Contact Lenses', '/scleral-lenses/'), L('Contact Lens Fittings', '/eye-care/contact-lens-fittings/'), L('Order Contacts', 'https://villageeyecare.lensferry.com/login/', true)] },
    ],
  },
  {
    label: 'Our Locations',
    href: `${SITE}/locations/`,
    card: { title: 'Our Locations', image: '/images/locations/university-village.webp', pos: '50% 30%' },
    places: true,
  },
  {
    label: 'Patient Resources',
    href: `${SITE}/patient-tools/`,
    card: { title: 'Patient Resources', image: '/images/features/doctors-at-work.webp', pos: '50% 40%' },
    groups: [
      { title: 'Appointments & Forms', links: [L('Make an Appointment', links.appointment, true), L('Patient Registration', links.registration, true)] },
      { title: 'Referrals', links: [L('Refer a Patient', '/referral/')] },
      { title: 'Insurance & Billing', links: [L('Insurance & Vision Plans', '/resources/vision-insurance/'), { label: `Billing: ${contact.billing}`, href: contact.billingHref }] },
      { title: 'Patient Support', links: [L('FAQs', '/resources/faqs/'), L('Contact Us', '/contact-us/'), L('Privacy Policy', '/privacy-policy'), L('HIPAA Agreement', '/resources/2026-hipaa-agreement')] },
    ],
  },
];

/* Secondary items that sit in the utility row above the main bar */
export const utilityNav = [
  { label: 'Our Collection', href: links.collection, external: true },
  { label: 'Referral', href: links.referral },
];

/* ---------- Hero: the main banner message of the live homepage ---------- */
export const hero = {
  title: ['Your Vision,', 'Our Priority'],
  lead: 'We offer Comprehensive Eye Exams, Designer Eyewear & Contact Lenses',
  locationsTitle: 'Our Five Locations in Chicago',
  photo: {
    src: '/images/hero/exam-2400.webp',
    srcSmall: '/images/hero/exam-1400.webp',
    blur: '/images/hero/exam-blur.webp',
    alt: 'A Village Eyecare optometrist examining a patient’s eyes with a slit lamp, seen through a pair of glasses',
  },
};

/* Counts are taken from the live homepage: “over 50 years”, keratoconus “for over 20 years”,
   the five listed Chicago locations and the seven doctors listed under “Our Doctors”. */
export const stats = [
  { value: 50, suffix: '+', label: 'Years of eye care in Chicago' },
  { value: 20, suffix: '+', label: 'Years treating keratoconus' },
  { value: 5, suffix: '', label: 'Chicago locations' },
  { value: 7, suffix: '', label: 'Optometrists on our team' },
];

/* ---------- Welcome / About ---------- */
/* wording from the client's homepage document (Website Homepage changes, Dec 2026) */
export const about = {
  title: ['Welcome', 'to Village Eyecare'],
  eyebrow: 'Our commitment to your vision',
  subtitle: 'Personalized, Advanced Eye Care for Every Stage of Life',
  paragraphs: [
    'Village Eyecare is a physician-led optometry practice proudly serving Chicago for over 50 years. As co-owners and practicing optometrists, we are deeply committed to providing exceptional, personalized eye care in a warm, professional environment.',
    'We combine advanced technology, ongoing clinical education, and a curated selection of designer eyewear to deliver comprehensive care—from routine eye exams to specialty treatments—for you and your family. Our goal is simple: to protect and enhance your vision with the highest quality care and personal attention you deserve.',
  ],
  values: [
    { icon: 'eye', label: 'Comprehensive Eye Care' },
    { icon: 'microscope', label: 'Advanced Technology' },
    { icon: 'glasses', label: 'Curated Eyewear' },
    { icon: 'family', label: 'Care for the Whole Family' },
    { icon: 'heart', label: 'A Patient-First Approach' },
  ],
  image: '/images/hero/optical-shop.webp',
  imageAlt: 'A smiling Village Eyecare optometrist in front of shelves of designer eyeglass frames',
  imageSmall: '/images/about/dr-sood-dr-sarai-2026.webp',
  imageSmallAlt: 'Dr Sarai & Dr Sood Chicago Eye Doctors',
};

/* ---------- Why choose us (all nine differentiators, verbatim).
   card / short: the card title and short line from the client's homepage document ---------- */
const W = SITE;
export const differentiators = [
  {
    id: 'keratoconus',
    title: 'Keratoconus',
    card: 'Keratoconus Care', short: 'Specialized treatment for irregular corneas',
    text: 'At Village Eyecare, we have been treating patients with keratoconus and irregular corneas for over 20 years and now have one of the largest keratoconus clinics in Illinois.',
    image: '/images/features/keratoconus-exam.webp',
    href: `${W}/eye-care/keratoconus/`,
    featured: true,
  },
  {
    id: 'ortho',
    title: 'Orthokeratology',
    short: 'FDA-approved, non-surgical myopia control',
    text: 'Orthokeratology, also known as Ortho-K, is an FDA-approved, non-surgical treatment in which custom-designed corneal molds (similar to contact lenses) are used to gently reshape the cornea of the eye.',
    image: '/images/features/orthokeratology.webp',
    href: `${W}/orthokeratology/`,
    featured: true,
  },
  {
    id: 'dry-eye',
    title: 'Dry Eye',
    card: 'Dry Eye Treatment', short: 'Advanced, personalized relief for lasting comfort',
    text: 'Village Eyecare is equipped with the latest in diagnostic equipment that aids in the determining the cause of the dryness which allows for a more effective treatment plan.',
    image: '/images/features/dry-eye.webp',
    href: `${W}/eye-care/dry-eye-treatment/`,
    featured: true,
  },
  {
    id: 'testing',
    title: 'Advanced Testing',
    short: 'State-of-the-art imaging for early, accurate diagnosis',
    text: 'With the latest diagnostic equipment, we can detect eye problems sooner, resulting in more effective treatment.',
    image: '/images/features/advanced-testing-room.webp',
    href: `${W}/eye-care/eye-tech/`,
    featured: true,
  },
  {
    id: 'eyewear',
    title: 'Designer Eyewear',
    short: 'Curated, distinctive frames from around the world',
    text: 'Find the right eyewear for your face and lifestyle, with our wide variety of unique frames from around the world.',
    image: '/images/features/designer-sunglasses.webp',
    href: `${W}/eyewear/designer-eyewear/`,
    featured: true,
  },
  {
    id: 'lenses',
    title: 'Premium Lenses',
    short: 'Quality materials and coatings for clarity and comfort',
    text: 'High quality lens materials, designs and coatings ensure maximum clarity and comfort.',
    image: '/images/features/premium-lens.webp',
    href: `${W}/eyewear/eyeglasses-chicago/`,
    featured: true,
  },
  {
    id: 'doctors',
    title: 'Our Doctors',
    text: 'Our experienced optometrists and staff care about your well-being and work to provide the best eye care possible.',
    image: '/images/features/doctors-at-work.webp',
    href: `${W}/about-us/our-doctors/`,
    icon: 'stethoscope',
  },
  {
    id: 'lab',
    title: 'On-Site Lab',
    text: 'Get your eyeglass order faster and made exactly to your doctor’s specifications.',
    image: '/images/features/onsite-lab-machine.webp',
    href: `${W}/same-day-glasses/`,
    icon: 'glasses',
  },
  {
    id: 'community',
    title: 'Community Focused',
    text: 'We believe in delivering the best service because our community deserves it.',
    image: '/images/features/community-eye-exam.webp',
    href: `${W}/news/organizations-partners/`,
    icon: 'heart-handshake',
  },
];

/* ---------- Doctors (all seven, exact names & designations) ---------- */
export const doctors = [
  { name: 'Dr. Satti Sarai OD', role: 'Owner & Optometrist', image: '/images/doctors/sarai-cutout.webp', href: `${SITE}/about-us/our-doctors/dr-satti-sarai-od/` },
  { name: 'Dr. Mona Sood OD', role: 'Owner & Optometrist', image: '/images/doctors/sood-cutout.webp', href: `${SITE}/about-us/our-doctors/dr-mona-sood-od/` },
  { name: 'Dr. Krista Mathson OD', role: 'Associate Optometrist', image: '/images/doctors/mathson-cutout.webp', href: `${SITE}/about-us/our-doctors/dr-krista-mathson-od/` },
  { name: 'Dr. Abigail Gonsalves', role: 'Associate Optometrist', image: '/images/doctors/gonsalves-cutout.webp', href: `${SITE}/about-us/our-doctors/dr-gonsalves-od/` },
  { name: 'Dr. Elizabeth Casper OD', role: 'Associate Optometrist', image: '/images/doctors/casper-cutout.webp', href: `${SITE}/about-us/our-doctors/dr-elizabeth-casper/` },
  { name: 'Dr. Katje Windel OD', role: 'Associate Optometrist', image: '/images/doctors/windel-cutout.webp', href: `${SITE}/about-us/our-doctors/dr-katje-windel-od/` },
  { name: 'Dr. Rachel Lee', role: 'Associate Optometrist', image: '/images/doctors/lee-cutout.webp', href: `${SITE}/about-us/our-doctors/dr-rachel-lee/` },
];

/* ---------- Testimonials (verbatim; each shows five stars on the live site) ---------- */
export const testimonials = [
  { name: 'Deanna P.', rating: 5, text: 'Efficient service. Staff and Doctor very knowledgeable.' },
  {
    name: 'Debra C.',
    rating: 5,
    text: 'Thanks for allowing me to remember what real customer service looks and feels like during a time when people are treated so haphazardly. Village Eyecare is an excellent operation with a caring staff and Doctor Sarai is awesome. Your establishment is over the top and represents the model of services that needs to be duplicated throughout the industry.',
  },
  {
    name: 'Tara M',
    rating: 5,
    text: 'The staff are phenomenal. This place really gave what it was supposed to gave. The patience, the thoroughness is astounding. They really go above and beyond. Definitely recommend this place for anyone with eye concerns ESPECIALLY keratoconus! You will not go wrong going here. Just call ahead and check in with any questions you may have about literally anything from eye concerns to payment.',
  },
  {
    name: 'Christina L.',
    rating: 5,
    text: 'How in the world did I live and see before Village Eyecare and Dr. Sarai??? For anyone who has Keratoconus and depends on specialized contact lenses to view the world…we know the struggle. The staff at Village Eyecare is simply impeccable. They are professional, courteous, skillful and compassionate towards everyone who walks in the door! In addition, I can never verbally express enough adjectives to describe Dr. Sarai and his personality in the ways he truly cares for his patients! This man is a genius at his craft and technology advances in treating cornea disease and he listens and takes time to know his patients! Every year at every appointment I worship the universe in allowing me to find this place!',
  },
  { name: 'Sarah C.', rating: 5, text: 'Staff was super friendly, and offered lots of explanations for everything that was going on' },
];

/* ---------- Locations (exact addresses, phones and hours) ----------
   photos: scripts/make_location_photos.py. South Loop still uses the photo of the live
   locations page: the client's folder has no picture of that shop yet. */
const WEEKDAY_HOURS = [
  ['Monday', '9am – 6pm'],
  ['Tuesday', '9am – 6pm'],
  ['Wednesday', '9am – 6pm'],
  ['Thursday', '9am – 6pm'],
  ['Friday', '9am – 6pm'],
  ['Saturday', 'Closed'],
  ['Sunday', 'Closed'],
];

export const locations = [
  { name: 'University Village', page: `${SITE}/locations/university-village-optometrist/`, photo: { src: '/images/locations/university-village.webp', pos: '50% 0%' }, title: 'Eyecare - University Village', street: '1116 W. Taylor St.', city: 'Chicago, IL 60607', phone: '(312) 829-6173', tel: 'tel:3128296173', href: `${SITE}/locations/#universityvillage`, hours: WEEKDAY_HOURS },
  { name: 'South Loop', page: `${SITE}/locations/south-loop-optometrist/`, photo: { src: 'https://villageeyecare.net/wp-content/uploads/2015/03/VillageEyecare-SouthLoop.jpg', pos: '50% 24%' }, title: 'Village Eyecare - South Loop', street: '1243 S. Wabash Ave.', city: 'Chicago, IL 60605', phone: '(312) 663-4250', tel: 'tel:3126634250', href: `${SITE}/locations/#southloop`, hours: WEEKDAY_HOURS },
  { name: 'Hyde Park', page: `${SITE}/locations/hyde-park-optometrist/`, photo: { src: '/images/locations/hyde-park.webp', pos: '50% 0%' }, title: 'Village Eyecare - Hyde Park', street: '1613 E 55th St.', city: 'Chicago, IL 60615', phone: '(773) 363-0202', tel: 'tel:7733630202', href: `${SITE}/locations/#hydepark`, hours: WEEKDAY_HOURS },
  { name: 'Wicker Park', page: `${SITE}/locations/wicker-park-optometrist/`, photo: { src: '/images/locations/wicker-park.webp', pos: '50% 0%' }, title: 'Village Eyecare - Wicker Park', street: '1903 W. Division St.', city: 'Chicago, IL 60622', phone: '(773) 697-7370', tel: 'tel:7736977370', href: `${SITE}/locations/#wickerpark`, hours: WEEKDAY_HOURS },
  { name: 'Edgewater', page: `${SITE}/locations/edgewater-optometrist/`, photo: { src: '/images/locations/edgewater.webp', pos: '50% 0%' }, title: 'Village Eyecare - Edgewater', street: '6200 N. Clark St.', city: 'Chicago, IL 60660', phone: '(773) 743-1221', tel: 'tel:7737431221', href: `${SITE}/locations/#edgewater`, hours: WEEKDAY_HOURS },
];

/* Info bar under the hero: fixed numbers, each one stated on the live site
   (50 years and 20 years in its own text, five open offices, seven doctors listed) */
export const heroStats = [
  { value: '50+', label: 'Years serving Chicago' },
  { value: '5', label: 'Chicago locations' },
  { value: '7', label: 'Experienced optometrists' },
  { value: '20+', label: 'Years of keratoconus care' },
];

export const comingSoon = { name: 'Elmhurst', status: 'Coming Soon', text: 'A new Village Eyecare location in Elmhurst!' };

/* ---------- Homepage banners: wording copied from the live banner artwork
   (the two other live banners, “Your Vision, Our Priority” and “Our Five
   Locations in Chicago”, are the hero),
   photos from the client's updated set. photo.fit: 'cutout' (transparent figure),
   'bleed' (cut-out that runs off the top and right edges),
   'blend' (white studio background) or 'photo' (full picture) ---------- */
export const banners = [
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

/* ---------- Sliding hero: all seven live homepage banners, same wording ----------
   lines: the title, one entry per line (the last one, or the last `accent` ones, orange).
   scene: public/images/hero/scene-*.webp; pos: which part stays in view. */
const bannerLink = (title) => banners.find((b) => b.title === title);
export const heroSlides = [
  {
    /* wording from the client's homepage document; the live banner line stays above it */
    eyebrow: 'Your Vision, Our Priority',
    lines: ['Eye Care for', 'Every Stage', 'of Life.'],
    accent: 2,
    text: 'Medical eye care, advanced technology and designer eyewear—trusted in Chicago for over 50 years.',
    scene: 'vision', w: 1900, h: 1193, pos: '20% 50%',
    alt: 'A Village Eyecare optometrist examining a patient’s eyes with a slit lamp',
  },
  {
    ...bannerLink('Love Your Look, Enhance Your Vision'),
    lines: ['Love Your Look,', 'Enhance', 'Your Vision'],
    text: 'Unique designer frames from around the world, chosen for your face and lifestyle.',
    scene: 'look', w: 1900, h: 1378, pos: '92% 100%', alt: 'Woman wearing designer eyeglasses',
  },
  {
    ...bannerLink('Specialized Contact Lenses'),
    lines: ['Specialized', 'Contact Lenses'],
    text: 'Scleral and specialty lenses for keratoconus, irregular corneas and hard-to-fit eyes.',
    scene: 'contact', w: 1900, h: 1378, pos: '100% 40%', alt: 'Man putting in a contact lens',
  },
  {
    ...bannerLink('Urgent Eyecare'),
    lines: ['Urgent', 'Eyecare'],
    text: 'Eye pain, an injury or a sudden change in vision? Call us right away.',
    scene: 'urgent', w: 1900, h: 1267, pos: '24% 50%', alt: 'Optometrist checking a patient’s eyes in the exam room',
  },
  {
    ...bannerLink('Same-Day Eyeglasses'),
    lines: ['Same-Day', 'Eyeglasses'],
    text: 'Our on-site lab makes your glasses faster—exactly to your doctor’s prescription.',
    scene: 'same-day', w: 1900, h: 1378, pos: '92% 100%', alt: 'Man and woman wearing eyeglasses',
  },
  {
    ...bannerLink('Most Major Insurances Accepted'),
    lines: ['Most Major', 'Insurances', 'Accepted'],
    text: 'Quality eye care made easy—we help you get the most from your plan.',
    logos: { ...bannerLink('Most Major Insurances Accepted').logos, src: '/images/hero/slide-insurance-logos.webp' },
    scene: 'insurance', w: 1900, h: 1378, pos: '94% 60%', alt: 'Eye chart seen through a pair of eyeglasses',
  },
  {
    lines: ['Our Five', 'Locations', 'in Chicago'],
    places: true,
    scene: 'sign', w: 1900, h: 1378, pos: '92% 50%', alt: 'Village Eyecare shop sign in the shape of eyeglasses',
  },
];

/* ---------- Footer ---------- */
/* Quick links, as in the client's footer design */
export const footerLinks = [
  { label: 'Our Doctors', href: `${SITE}/about-us/our-doctors/` },
  { label: 'Patient Forms', href: links.registration, external: true },
  { label: 'Services', href: `${SITE}/eye-care/` },
  { label: 'FAQs', href: `${SITE}/resources/faqs/` },
  { label: 'Products', href: `${SITE}/eyewear/` },
  { label: 'Join Our Team', href: `${SITE}/jobs` },
  { label: 'Insurance', href: `${SITE}/resources/vision-insurance/` },
  { label: 'Order Contacts', href: links.orderContacts, external: true },
  { label: 'Eye Conditions', href: `${SITE}/patient-education/` },
  { label: 'Refer a Patient', href: links.referral },
];

export const legalLinks = [
  { label: 'Privacy Policy', href: `${SITE}/privacy-policy` },
  { label: 'HIPAA Agreement', href: `${SITE}/resources/2026-hipaa-agreement` },
  { label: 'Patient Agreement', href: `${SITE}/resources/patient-financial-responsibility-agreement` },
];

export const patientResources = [
  { label: 'Make An Appointment', href: links.appointment, external: true },
  { label: 'Patient Registration', href: links.registration, external: true },
  { label: 'Order Contacts', href: links.orderContacts, external: true },
  { label: 'Our Collection', href: links.collection, external: true },
  { label: 'Referral', href: links.referral },
];

export const social = [
  { label: 'Facebook', href: 'https://www.facebook.com/VillageEyecareChicago', icon: 'facebook' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/village-eyecare', icon: 'linkedin' },
  { label: 'YouTube', href: 'https://www.youtube.com/user/VillageEyeChicago', icon: 'youtube' },
  { label: 'Instagram', href: 'https://instagram.com/villageeyecare/', icon: 'instagram' },
];

export const footer = {
  about: 'Comprehensive, personalized eye care for you and your family in Chicago for over 50 years.',
  tagline: 'LEARN, LIKE, FOLLOW, SHARE!',
  copyright: '© 2022 Village Eyecare. All Rights Reserved',
};
