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

/* ---------- Navigation (every destination from the live header) ---------- */
export const mainNav = [
  {
    label: 'About',
    href: `${SITE}/about-us/`,
    children: [
      { label: 'Our Doctors', href: `${SITE}/about-us/our-doctors/` },
      { label: 'Our Team', href: `${SITE}/about-us/our-team/` },
      { label: 'Our Story', href: `${SITE}/optometrist-chicago/#ourstory` },
      { label: 'Insurance Information', href: `${SITE}/resources/vision-insurance/` },
      { label: 'Testimonials', href: `${SITE}/testimonials/` },
      { label: 'Career', href: `${SITE}/jobs` },
    ],
  },
  {
    label: 'Products',
    href: `${SITE}/eyewear/`,
    mega: true,
    groups: [
      {
        label: 'Designer Eyeglasses',
        href: `${SITE}/eyewear/designer-eyewear/`,
        children: [
          { label: 'Village Eyewear', href: `${SITE}/eyewear/designer-eyewear/village-eyewear/` },
          { label: 'Barton Perreira', href: `${SITE}/eyewear/designer-eyewear/barton-perreira-eyewear/` },
          { label: 'Blackfin', href: `${SITE}/eyewear/designer-eyewear/blackfin-eyewear/` },
          { label: 'Etnia Barcelona', href: `${SITE}/eyewear/designer-eyewear/etnia-barcelona-eyewear/` },
          { label: 'Fendi', href: `${SITE}/eyewear/designer-eyewear/fendi-eyewear/` },
          { label: 'Gucci', href: `${SITE}/eyewear/designer-eyewear/gucci-eyewear/` },
          { label: 'iGreen', href: `${SITE}/eyewear/designer-eyewear/igreen-eyewear/` },
          { label: 'l.a.Eyeworks', href: `${SITE}/eyewear/designer-eyewear/l-a-eyeworks/` },
          { label: 'Lafont', href: `${SITE}/eyewear/designer-eyewear/lafont-eyewear/` },
          { label: 'Prada', href: `${SITE}/eyewear/designer-eyewear/prada-eyewear/` },
          { label: 'Prodesign Denmark', href: `${SITE}/eyewear/designer-eyewear/prodesign-denmark-eyewear/` },
          { label: 'Ray-Ban', href: `${SITE}/eyewear/designer-eyewear/ray-ban-eyewear/` },
          { label: 'Silhouette', href: `${SITE}/eyewear/designer-eyewear/silhouette/` },
          { label: 'Tom Ford', href: `${SITE}/eyewear/designer-eyewear/tom-ford-eyewear/` },
        ],
      },
      {
        label: 'Designer Sunglasses',
        href: `${SITE}/eyewear/designer-sunglasses/`,
        children: [
          { label: 'Village Eyewear', href: `${SITE}/eyewear/designer-eyewear/village-eyewear/` },
          { label: 'Tom Ford', href: `${SITE}/eyewear/designer-eyewear/tom-ford-eyewear/` },
          { label: 'Prada', href: `${SITE}/eyewear/designer-eyewear/prada-eyewear/` },
          { label: 'Gucci', href: `${SITE}/eyewear/designer-eyewear/gucci-eyewear/` },
          { label: 'Fendi', href: `${SITE}/eyewear/designer-eyewear/fendi-eyewear/` },
          { label: 'Lafont', href: `${SITE}/eyewear/designer-eyewear/lafont-eyewear/` },
          { label: 'Maui Jim', href: `${SITE}/eyewear/designer-sunglasses/maui-jim-sunglasses/` },
          { label: 'Ray-Ban', href: `${SITE}/eyewear/designer-eyewear/ray-ban-eyewear/` },
          { label: 'Rec Specs', href: `${SITE}/eyewear/designer-sunglasses/rec-specs-protective-eyewear/` },
        ],
      },
      {
        label: 'Ophthalmic Lenses',
        href: `${SITE}/eyewear/eyeglasses-chicago/`,
        children: [
          { label: 'Digital Lenses', href: `${SITE}/eyewear/eyeglasses-chicago/digital-lenses/` },
          { label: 'Hi Index Lenses', href: `${SITE}/eyewear/eyeglasses-chicago/hi-index-lenses/` },
          { label: 'Progressive Lenses', href: `${SITE}/eyewear/eyeglasses-chicago/progressive-lenses/` },
          { label: 'Computer Lenses', href: `${SITE}/eyewear/eyeglasses-chicago/computer-lenses/` },
          { label: 'Anti-reflective Lenses', href: `${SITE}/eyewear/eyeglasses-chicago/anti-reflective-lenses/` },
          { label: 'Polarized Lenses', href: `${SITE}/eyewear/eyeglasses-chicago/polarized-lenses/` },
          { label: 'Photochromic Lenses', href: `${SITE}/eyewear/eyeglasses-chicago/photochromic-lenses/` },
          { label: 'Blue Protect Lenses', href: `${SITE}/eyewear/eyeglasses-chicago/blue-protect-lenses/` },
          { label: 'Driving Lenses', href: `${SITE}/eyewear/eyeglasses-chicago/driving-lenses/` },
        ],
      },
      {
        label: 'Contact Lenses',
        href: `${SITE}/eyewear/contact-lenses-chicago/`,
        children: [
          { label: 'Acuvue', href: `${SITE}/eyewear/contact-lenses-chicago/` },
          { label: 'Alcon', href: `${SITE}/eyewear/contact-lenses-chicago/` },
          { label: 'Bausch & Lomb', href: `${SITE}/eyewear/contact-lenses-chicago/` },
          { label: 'Cooper Vision', href: `${SITE}/eyewear/contact-lenses-chicago/` },
          { label: 'Order Contacts', href: 'https://villageeyecare.lensferry.com/login/', external: true },
        ],
      },
      {
        label: 'Kids Eyeglasses',
        href: `${SITE}/eyewear/kids-eyeglasses/`,
        children: [
          { label: 'Mira Flex', href: `${SITE}/eyewear/kids-eyeglasses/mira-flex/` },
          { label: 'Ray-Ban Junior', href: `${SITE}/eyewear/kids-eyeglasses/ray-ban-junior/` },
        ],
      },
      {
        label: 'Scleral Lenses',
        href: `${SITE}/scleral-lenses/`,
        children: [],
      },
      {
        label: 'Our Collection',
        href: 'https://shop.villageeyecare.net/',
        external: true,
        children: [],
      },
    ],
  },
  {
    label: 'Services',
    href: `${SITE}/eye-care/`,
    columns: 2,
    children: [
      { label: 'Keratoconus Treatment', href: `${SITE}/eye-care/keratoconus/` },
      { label: 'Scleral Lenses', href: `${SITE}/scleral-lenses/` },
      { label: 'Same Day Glasses', href: `${SITE}/same-day-glasses/` },
      { label: 'Orthokeratology', href: `${SITE}/orthokeratology/` },
      { label: 'Myopia Control', href: `${SITE}/myopia-control/` },
      { label: 'Eye Examinations', href: `${SITE}/eye-care/eye-examinations/` },
      { label: 'Pediatric Eye Exams', href: `${SITE}/eye-care/pediatric-eye-exams/` },
      { label: 'Advanced Diagnostic Testing', href: `${SITE}/eye-care/eye-tech/` },
      { label: 'Contact Lens Fitting', href: `${SITE}/eye-care/contact-lens-fittings/` },
      { label: 'Dry Eye Treatment', href: `${SITE}/eye-care/dry-eye-treatment/` },
      { label: 'Laser Vision Correction', href: `${SITE}/eye-care/laser-vision-correction/` },
      { label: 'Urgent Eye Care', href: `${SITE}/eye-care/urgent-eye-care/` },
      { label: 'FAQs', href: `${SITE}/resources/faqs/` },
      { label: 'Privacy Policy', href: `${SITE}/resources/privacy-policy/` },
    ],
  },
  {
    label: 'Eye Conditions',
    href: `${SITE}/patient-education/`,
    columns: 3,
    children: [
      { label: 'Myopia (nearsighted)', href: `${SITE}/patient-education/myopia/` },
      { label: 'Keratoconus', href: `${SITE}/patient-education/keratoconus/` },
      { label: 'Hyperopia (farsighted)', href: `${SITE}/patient-education/hyperopia/` },
      { label: 'Presbyopia', href: `${SITE}/patient-education/presbyopia/` },
      { label: 'Astigmatism', href: `${SITE}/patient-education/astigmatism/` },
      { label: 'Amblyopia (Lazy Eye)', href: `${SITE}/patient-education/amblyopia/` },
      { label: 'Strabismus (Cross Eye)', href: `${SITE}/patient-education/strabismus/` },
      { label: 'Dry Eye Syndrome', href: `${SITE}/patient-education/dry-eye-syndrome/` },
      { label: 'Ocular Allergies', href: `${SITE}/patient-education/ocular-allergies/` },
      { label: 'Conjunctivitis (Pink Eye)', href: `${SITE}/patient-education/conjunctivitis/` },
      { label: 'Corneal Abrasion', href: `${SITE}/patient-education/corneal-abrasion/` },
      { label: 'Corneal Ulcer', href: `${SITE}/patient-education/corneal-ulcer/` },
      { label: 'Cataracts', href: `${SITE}/patient-education/cataracts/` },
      { label: 'Glaucoma', href: `${SITE}/patient-education/glaucoma/` },
      { label: 'Macular Degeneration', href: `${SITE}/patient-education/macular-degeneration/` },
      { label: 'Diabetic Retinopathy', href: `${SITE}/patient-education/diabetic-retinopathy/` },
      { label: 'Retinal Detachment', href: `${SITE}/patient-education/retinal-detachment/` },
      { label: 'Pinguecula/Pterygium', href: `${SITE}/patient-education/pinguecula-pterygium/` },
      { label: 'Blepharitis', href: `${SITE}/patient-education/blepharitis/` },
      { label: 'Lipiflow Thermal Pulsation', href: `${SITE}/patient-education/lipiflow-thermal-pulsation/` },
      { label: 'Meibomian Gland Dysfunction', href: `${SITE}/patient-education/meibomian-gland-dysfunction/` },
    ],
  },
  {
    label: 'News',
    href: `${SITE}/news/`,
    children: [
      { label: 'Blog', href: `${SITE}/blog/` },
      { label: 'Photo Gallery', href: `${SITE}/news/photo-gallery/` },
      { label: 'Community Involvement', href: `${SITE}/news/organizations-partners/` },
      { label: 'Vision Walk 2026', href: `${SITE}/vision-walk-2026/` },
    ],
  },
  {
    label: 'Locations',
    href: `${SITE}/locations/`,
    children: [
      { label: 'University Village', href: `${SITE}/locations/university-village-optometrist/` },
      { label: 'South Loop', href: `${SITE}/locations/south-loop-optometrist/` },
      { label: 'Hyde Park', href: `${SITE}/locations/hyde-park-optometrist/` },
      { label: 'Wicker Park', href: `${SITE}/locations/wicker-park-optometrist/` },
      { label: 'Edgewater', href: `${SITE}/locations/edgewater-optometrist/` },
    ],
  },
  {
    label: 'Patient Tools',
    href: `${SITE}/patient-tools/`,
    children: [
      { label: 'Patient Registration', href: links.registration, external: true },
      { label: 'Make An Appointment', href: links.appointment, external: true },
      { label: 'Privacy Policy', href: `${SITE}/privacy-policy` },
      { label: 'Referral', href: `${SITE}/referral/` },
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
export const about = {
  title: ['Welcome', 'to Village Eyecare'],
  paragraphs: [
    'Village Eyecare is an established optometry practice providing comprehensive eye care in Chicago for over 50 years. Our goal is to provide our patients with the highest quality eye care in an inviting, pleasant and professional environment. We strive to offer the finest in optometry services, while giving you the personal attention you deserve from a qualified, caring eye doctor.',
    'We understand how important it is to stay current with the latest in eye care advances, which is why we are proactive with continuing education. Whether it is technology or the latest in designer eyewear fashion, we believe our patients deserve the best. We stay abreast of the latest changes in treatments and products, offering you the highest quality service available in the area.',
  ],
  safety: 'How We Are Keeping You & Our Employees Safe.',
  image: '/images/hero/optical-shop.webp',
  imageAlt: 'A smiling Village Eyecare optometrist in front of shelves of designer eyeglass frames',
  imageSmall: '/images/about/dr-sood-dr-sarai-2026.webp',
  imageSmallAlt: 'Dr Sarai & Dr Sood Chicago Eye Doctors',
};

/* ---------- Why choose us (all nine differentiators, verbatim) ---------- */
const W = SITE;
export const differentiators = [
  {
    id: 'keratoconus',
    title: 'Keratoconus',
    text: 'At Village Eyecare, we have been treating patients with keratoconus and irregular corneas for over 20 years and now have one of the largest keratoconus clinics in Illinois.',
    image: '/images/features/keratoconus-exam.webp',
    href: `${W}/eye-care/keratoconus/`,
    featured: true,
  },
  {
    id: 'ortho',
    title: 'Orthokeratology',
    text: 'Orthokeratology, also known as Ortho-K, is an FDA-approved, non-surgical treatment in which custom-designed corneal molds (similar to contact lenses) are used to gently reshape the cornea of the eye.',
    image: '/images/features/orthokeratology.webp',
    href: `${W}/orthokeratology/`,
    featured: true,
  },
  {
    id: 'dry-eye',
    title: 'Dry Eye',
    text: 'Village Eyecare is equipped with the latest in diagnostic equipment that aids in the determining the cause of the dryness which allows for a more effective treatment plan.',
    image: '/images/features/dry-eye.webp',
    href: `${W}/eye-care/dry-eye-treatment/`,
    featured: true,
  },
  {
    id: 'testing',
    title: 'Advanced Testing',
    text: 'With the latest diagnostic equipment, we can detect eye problems sooner, resulting in more effective treatment.',
    image: '/images/features/advanced-testing-room.webp',
    href: `${W}/eye-care/eye-tech/`,
    featured: true,
  },
  {
    id: 'eyewear',
    title: 'Designer Eyewear',
    text: 'Find the right eyewear for your face and lifestyle, with our wide variety of unique frames from around the world.',
    image: '/images/features/designer-sunglasses.webp',
    href: `${W}/eyewear/designer-eyewear/`,
    featured: true,
  },
  {
    id: 'lenses',
    title: 'Premium Lenses',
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
  { name: 'University Village', photo: { src: '/images/locations/university-village.webp', pos: '50% 0%' }, title: 'Eyecare - University Village', street: '1116 W. Taylor St.', city: 'Chicago, IL 60607', phone: '(312) 829-6173', tel: 'tel:3128296173', href: `${SITE}/locations/#universityvillage`, hours: WEEKDAY_HOURS },
  { name: 'South Loop', photo: { src: 'https://villageeyecare.net/wp-content/uploads/2015/03/VillageEyecare-SouthLoop.jpg', pos: '50% 24%' }, title: 'Village Eyecare - South Loop', street: '1243 S. Wabash Ave.', city: 'Chicago, IL 60605', phone: '(312) 663-4250', tel: 'tel:3126634250', href: `${SITE}/locations/#southloop`, hours: WEEKDAY_HOURS },
  { name: 'Hyde Park', photo: { src: '/images/locations/hyde-park.webp', pos: '50% 8%' }, title: 'Village Eyecare - Hyde Park', street: '1613 E 55th St.', city: 'Chicago, IL 60615', phone: '(773) 363-0202', tel: 'tel:7733630202', href: `${SITE}/locations/#hydepark`, hours: WEEKDAY_HOURS },
  { name: 'Wicker Park', photo: { src: '/images/locations/wicker-park.webp', pos: '50% 20%' }, title: 'Village Eyecare - Wicker Park', street: '1903 W. Division St.', city: 'Chicago, IL 60622', phone: '(773) 697-7370', tel: 'tel:7736977370', href: `${SITE}/locations/#wickerpark`, hours: WEEKDAY_HOURS },
  { name: 'Edgewater', photo: { src: '/images/locations/edgewater.webp', pos: '50% 72%' }, title: 'Village Eyecare - Edgewater', street: '6200 N. Clark St.', city: 'Chicago, IL 60660', phone: '(773) 743-1221', tel: 'tel:7737431221', href: `${SITE}/locations/#edgewater`, hours: WEEKDAY_HOURS },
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
   lines: the title, one entry per line (the last one is orange).
   scene: public/images/hero/scene-*.webp; pos: which part stays in view. */
const bannerLink = (title) => banners.find((b) => b.title === title);
export const heroSlides = [
  {
    lines: ['Your Vision,', 'Our Priority'],
    text: 'We offer Comprehensive Eye Exams, Designer Eyewear & Contact Lenses',
    scene: 'vision', w: 1900, h: 1193, pos: '20% 50%',
    alt: 'A Village Eyecare optometrist examining a patient’s eyes with a slit lamp',
  },
  {
    ...bannerLink('Love Your Look, Enhance Your Vision'),
    lines: ['Love Your Look,', 'Enhance', 'Your Vision'],
    scene: 'look', w: 1900, h: 1378, pos: '92% 100%', alt: 'Woman wearing designer eyeglasses',
  },
  {
    ...bannerLink('Specialized Contact Lenses'),
    lines: ['Specialized', 'Contact Lenses'],
    scene: 'contact', w: 1900, h: 1378, pos: '100% 40%', alt: 'Man putting in a contact lens',
  },
  {
    ...bannerLink('Urgent Eyecare'),
    lines: ['Urgent', 'Eyecare'],
    scene: 'urgent', w: 1900, h: 1267, pos: '24% 50%', alt: 'Optometrist checking a patient’s eyes in the exam room',
  },
  {
    ...bannerLink('Same-Day Eyeglasses'),
    lines: ['Same-Day', 'Eyeglasses'],
    scene: 'same-day', w: 1900, h: 1378, pos: '92% 100%', alt: 'Man and woman wearing eyeglasses',
  },
  {
    ...bannerLink('Most Major Insurances Accepted'),
    lines: ['Most Major', 'Insurances', 'Accepted'],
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
export const footerLinks = [
  { label: 'Our Doctors', href: `${SITE}/our-doctors` },
  { label: 'Insurance', href: `${SITE}/resources/vision-insurance/` },
  { label: 'Products', href: `${SITE}/eyewear` },
  { label: 'Services', href: `${SITE}/eye-care` },
  { label: 'Reviews', href: `${SITE}/testimonials` },
  { label: 'FAQs', href: `${SITE}/faqs` },
  { label: 'Eye Conditions', href: `${SITE}/patient-education` },
  { label: 'Contact Us', href: `${SITE}/contact-us` },
  { label: 'Join Our Team', href: `${SITE}/jobs` },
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
  tagline: 'LEARN, LIKE, FOLLOW, SHARE!',
  copyright: '© 2022 Village Eyecare. All Rights Reserved',
};
