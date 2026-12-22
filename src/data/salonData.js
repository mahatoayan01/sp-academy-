/**
 * ============================================================================
 * SP BEAUTY SALON AND ACADEMY — SINGLE EDITABLE DATA FILE
 * ============================================================================
 * Edit ANY salon detail, price, offer, academy course, team member, FAQ,
 * review, opening hour, image path, or demo booking in this one file.
 *
 * IMPORTANT FACTUAL NOTES:
 * - Real facts (address, phones, hours, 4.9 rating, 244 reviews, verbatim
 *   reviews, 4 Festive Glow Packages poster, ladies-only rule, Instagram
 *   handle, Renu Pal & Mili Bharot names) come directly from the public
 *   Google Maps listing (place_id: ChIJ5YajJXibXjkR6xVqOIK4hd4).
 * - Items marked with "Price on request", "Editable placeholder", or
 *   "Sample image" should be replaced with exact final details before
 *   going live.
 */

export const salonInfo = {
  name: 'SP Beauty Salon and Academy',
  shortName: 'SP Beauty',
  category: 'Ladies Beauty Parlour & Academy',
  exclusivityBadge: 'Exclusively for Ladies',
  womenOwned: true,
  tagline: 'Stay Beautiful Always',
  rating: 4.9,
  reviewCount: 244,
  ratingBreakdown: [
    { stars: 5, count: 231 },
    { stars: 4, count: 7 },
    { stars: 3, count: 3 },
    { stars: 2, count: 0 },
    { stars: 1, count: 3 },
  ],
  address:
    'Prernadeep Bunglows, 15/2, near Nirma Vidyavihar School, off Judges Bunglow Road, Bodakdev, Ahmedabad, Gujarat 380054',
  shortAddress: '15/2 Prernadeep Bunglows, Off Judges Bungalow Rd, Bodakdev, Ahmedabad',
  plusCode: '2GR9+M2 Ahmedabad, Gujarat',
  coordinates: { lat: 23.0417376, lng: 72.5175383 },
  phoneDisplay: '087339 16439',
  phoneDial: '+918733916439',
  secondaryPhoneDisplay: '97274 46439',
  secondaryPhoneDial: '+919727446439',
  whatsappNumber: '918733916439',
  email: 'hello@spbeautysalon-placeholder.com', // Editable placeholder — no email listed on Google Maps
  instagramHandle: '@sp_beautysalon_',
  instagramUrl: 'https://www.instagram.com/sp_beautysalon_?igsh=YnY0c29udjd5Z3Jh',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=SP%20Beauty%20Salon%20and%20Academy&query_place_id=ChIJ5YajJXibXjkR6xVqOIK4hd4',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=23.0417376,72.5175383&destination_place_id=ChIJ5YajJXibXjkR6xVqOIK4hd4',
  embedMapUrl:
    'https://www.google.com/maps?q=23.0417376,72.5175383+(SP+Beauty+Salon+and+Academy)&z=16&output=embed',
  attributes: [
    'Women-owned',
    'Exclusively for ladies',
    'Complimentary beverages',
    'Free Wi-Fi',
    'Free street parking',
    'Restroom available',
    'Good for kids',
    'Accepts walk-ins & appointments',
    'Cards & Google Pay accepted',
  ],
};

export const openingHours = [
  { day: 'Monday', hours: '10:00 AM – 9:00 PM', openHour: 10, closeHour: 21 },
  { day: 'Tuesday', hours: '10:00 AM – 9:00 PM', openHour: 10, closeHour: 21 },
  { day: 'Wednesday', hours: '10:00 AM – 9:00 PM', openHour: 10, closeHour: 21 },
  { day: 'Thursday', hours: '10:00 AM – 9:00 PM', openHour: 10, closeHour: 21 },
  { day: 'Friday', hours: '10:00 AM – 9:00 PM', openHour: 10, closeHour: 21 },
  { day: 'Saturday', hours: '10:00 AM – 9:00 PM', openHour: 10, closeHour: 21 },
  { day: 'Sunday', hours: '10:00 AM – 9:00 PM', openHour: 10, closeHour: 21 },
];

/**
 * IMAGE REGISTRY
 * Every file is stored locally inside /public/images/ with prefix "sp-beauty-".
 * Real Google Maps photos have isSample: false.
 * Stock/sample images are clearly labeled isSample: true with source URL.
 */
export const mediaAssets = {
  interior: {
    src: '/images/sp-beauty-interior-01.jpg',
    alt: 'Real interior of SP Beauty Salon and Academy in Bodakdev featuring peacock teal styling chairs, fluted reception counter, brass chandelier and botanical wallpaper',
    isSample: false,
    source: 'Google Maps listing (ChIJ5YajJXibXjkR6xVqOIK4hd4)',
    licenseNote: 'Salon own Google Maps photo',
  },
  exterior: {
    src: '/images/sp-beauty-exterior-01.jpg',
    alt: 'Real storefront of SP Beauty Salon and Academy showing deep teal signage reading Only for ladies with Hair, Skin, MakeUp and Nails pills',
    isSample: false,
    source: 'Google Maps listing (ChIJ5YajJXibXjkR6xVqOIK4hd4)',
    licenseNote: 'Salon own Google Maps photo',
  },
  bridal: {
    src: '/images/sp-beauty-bridal-makeup-01.jpg',
    alt: 'Sample editorial Indian bridal makeup portrait with traditional gold jewelry',
    isSample: true,
    source: 'https://www.pexels.com/photo/elegant-bride-in-traditional-attire-mirror-reflection-28941551/',
    licenseNote: 'Sample image — replace with SP Beauty real bridal portfolio photos before launch',
  },
  hairSpa: {
    src: '/images/sp-beauty-hair-spa-01.jpg',
    alt: 'Sample image of relaxing salon hair spa wash and scalp care treatment',
    isSample: true,
    source: 'https://www.pexels.com/photo/a-person-washing-a-woman-s-hair-in-the-salon-7755663/',
    licenseNote: 'Sample image — replace before going live if desired',
  },
  hairColour: {
    src: '/images/sp-beauty-hair-colour-01.jpg',
    alt: 'Sample image of glossy brunette hair colour and salon styling',
    isSample: true,
    source: 'https://www.pexels.com/photo/close-up-of-hair-coloring-process-in-salon-29546551/',
    licenseNote: 'Sample image — replace before going live if desired',
  },
  skinFacial: {
    src: '/images/sp-beauty-facial-skin-01.jpg',
    alt: 'Sample image of calming women skincare facial treatment in spa room',
    isSample: true,
    source: 'https://www.pexels.com/photo/relaxing-facial-treatment-in-abuja-spa-36436447/',
    licenseNote: 'Sample image — replace before going live if desired',
  },
  nails: {
    src: '/images/sp-beauty-nails-manipedi-01.jpg',
    alt: 'Sample image of luxury manicure nail polish finishing at salon',
    isSample: true,
    source: 'https://www.pexels.com/photo/person-holding-black-glass-bottle-7321732/',
    licenseNote: 'Sample image — replace before going live if desired',
  },
  waxing: {
    src: '/images/sp-beauty-waxing-threading-01.jpg',
    alt: 'Sample image of botanical skincare preparation and calm waxing spa setup',
    isSample: true,
    source: 'https://www.pexels.com/photo/pump-bottle-on-a-coaster-7797743/',
    licenseNote: 'Sample image — replace before going live if desired',
  },
  packages: {
    src: '/images/sp-beauty-glow-packages-01.jpg',
    alt: 'Sample image of facial serum bottles and spa towel flat-lay for glow packages',
    isSample: true,
    source: 'https://www.pexels.com/photo/luxury-serum-bottles-on-elegant-display-35274767/',
    licenseNote: 'Sample image — replace before going live if desired',
  },
  academy: {
    src: '/images/sp-beauty-academy-vanity-01.jpg',
    alt: 'Sample image of neatly arranged makeup brushes and palettes on a vanity table (no people shown)',
    isSample: true,
    source: 'https://www.pexels.com/photo/makeup-brushes-on-case-2547541/',
    licenseNote: 'Sample image — neutral setup, never presented as real academy students',
  },
};

/**
 * SERVICE CATEGORIES
 * Strictly ladies-only services actually offered by SP Beauty Salon and Academy.
 * (No men's grooming category — confirmed exclusively ladies' salon.)
 */
export const serviceCategories = [
  { id: 'all', label: 'All Services' },
  { id: 'hair', label: 'Hair' },
  { id: 'skin', label: 'Skin' },
  { id: 'makeup', label: 'Makeup' },
  { id: 'bridal', label: 'Bridal' },
  { id: 'nails', label: 'Nails' },
  { id: 'waxing', label: 'Waxing & Threading' },
];

/**
 * SERVICES MENU
 * Exact names verified from Google Maps reviews, menu poster & signage.
 * Individual prices not shown on Maps are honestly labeled "Price on request"
 * (numeric price: null) so we never invent salon prices.
 */
export const services = [
  // HAIR
  {
    id: 'haircut-styling',
    category: 'hair',
    name: 'Precision Haircut & Blow-Dry',
    description:
      'Face-framing cut tailored to your hair texture and comfort, finished with a smooth salon blow-dry.',
    duration: '45 mins',
    price: null,
    priceLabel: 'Price on request',
    image: mediaAssets.hairColour,
    popular: true,
  },
  {
    id: 'hair-colour',
    category: 'hair',
    name: 'Hair Colouring & Root Touch-Up',
    description:
      'Custom global colour, highlights, or subtle root coverage matched to your skin tone for glossy, natural-looking results.',
    duration: '90–120 mins',
    price: null,
    priceLabel: 'Price on request',
    image: mediaAssets.hairColour,
    popular: true,
  },
  {
    id: 'keratin-treatment',
    category: 'hair',
    name: 'Keratin Smooth Treatment',
    description:
      'Frizz-taming keratin infusion that leaves dry or unruly hair noticeably softer, shinier and easier to manage.',
    duration: '120–150 mins',
    price: null,
    priceLabel: 'Price on request',
    image: mediaAssets.hairSpa,
    popular: true,
  },
  {
    id: 'hair-spa-ayurvedic',
    category: 'hair',
    name: 'Ayurvedic Hair Spa',
    description:
      'Nourishing scalp and strand therapy with relaxing massage to restore moisture and calm tired hair. Featured in the ₹1,999 Glow Package.',
    duration: '45 mins',
    price: null,
    priceLabel: 'Price on request',
    image: mediaAssets.hairSpa,
    popular: false,
  },
  {
    id: 'hair-spa-loreal',
    category: 'hair',
    name: "L'Oréal Hair Spa",
    description:
      'Deep-conditioning salon spa ritual designed to hydrate dull strands and leave hair feeling silky and light. Featured in the ₹2,499 Glow Package.',
    duration: '45 mins',
    price: null,
    priceLabel: 'Price on request',
    image: mediaAssets.hairSpa,
    popular: true,
  },
  {
    id: 'hair-spa-kerashine',
    category: 'hair',
    name: 'Kerashine Hair Spa',
    description:
      'Intense smoothing and gloss hair spa ideal for festive events and chemically treated hair. Featured in the ₹3,499 Glow Package.',
    duration: '50 mins',
    price: null,
    priceLabel: 'Price on request',
    image: mediaAssets.hairSpa,
    popular: false,
  },
  {
    id: 'head-massage',
    category: 'hair',
    name: 'Relaxing Head Massage',
    description:
      'Soothing oil head massage consistently praised by clients for easing stress and relieving tension.',
    duration: '30 mins',
    price: null,
    priceLabel: 'Price on request',
    image: mediaAssets.hairSpa,
    popular: false,
  },

  // SKIN
  {
    id: 'fruit-cleanup',
    category: 'skin',
    name: 'Fruit Clean Up',
    description:
      'Gentle pore-clearing clean up that refreshes skin and lifts daily dullness for an instant fresh feel.',
    duration: '35 mins',
    price: null,
    priceLabel: 'Price on request',
    image: mediaAssets.skinFacial,
    popular: false,
  },
  {
    id: 'insta-glow-facial',
    category: 'skin',
    name: 'Insta Glow Facial',
    description:
      'Quick radiance-boosting facial crafted for pre-event freshness and luminous skin before parties or gatherings.',
    duration: '50 mins',
    price: null,
    priceLabel: 'Price on request',
    image: mediaAssets.skinFacial,
    popular: false,
  },
  {
    id: 'hyaluronic-facial',
    category: 'skin',
    name: 'Hyaluronic Hydrating Facial',
    description:
      'Deep moisture-locking facial ritual tailored to soothe dryness and leave skin plump and supple.',
    duration: '60 mins',
    price: null,
    priceLabel: 'Price on request',
    image: mediaAssets.skinFacial,
    popular: true,
  },
  {
    id: 'hydra-facial',
    category: 'skin',
    name: 'Hydra Facial',
    description:
      'Multi-step deep cleansing, exfoliation and hydration treatment for clear, glowing, camera-ready skin.',
    duration: '60 mins',
    price: null,
    priceLabel: 'Price on request',
    image: mediaAssets.skinFacial,
    popular: true,
  },
  {
    id: 'face-dtan',
    category: 'skin',
    name: 'Face D-Tan Ritual',
    description:
      'Targeted tan-removal pack to brighten uneven tone caused by Ahmedabad sun exposure.',
    duration: '25 mins',
    price: null,
    priceLabel: 'Price on request',
    image: mediaAssets.waxing,
    popular: false,
  },
  {
    id: 'relaxing-massage',
    category: 'skin',
    name: 'Relaxing Body & Stress-Relief Massage',
    description:
      'Comfortable, unhurried relaxation massage tailored for women guests in a calm, hygienic setting.',
    duration: '60 mins',
    price: null,
    priceLabel: 'Price on request',
    image: mediaAssets.waxing,
    popular: false,
  },

  // MAKEUP
  {
    id: 'party-makeup',
    category: 'makeup',
    name: 'Party & Event Makeup',
    description:
      'Skin-tone-matched, age-appropriate soft glam makeup for receptions, festivals, birthdays and family celebrations.',
    duration: '60 mins',
    price: null,
    priceLabel: 'Price on request',
    image: mediaAssets.bridal,
    popular: true,
  },
  {
    id: 'saree-draping',
    category: 'makeup',
    name: 'Saree Draping & Hairstyling',
    description:
      'Neat, secure saree draping paired with occasion hairstyling so you move comfortably all day.',
    duration: '45 mins',
    price: null,
    priceLabel: 'Price on request',
    image: mediaAssets.bridal,
    popular: false,
  },

  // BRIDAL
  {
    id: 'bridal-shaadi',
    category: 'bridal',
    name: 'Wedding / Shaadi Bridal Makeup',
    description:
      'Signature bridal look by Renu Pal designed around your skin tone, outfit and jewelry — refined, luminous and never gaudy.',
    duration: '150–180 mins',
    price: null,
    priceLabel: 'Price on request',
    image: mediaAssets.bridal,
    popular: true,
  },
  {
    id: 'bridal-haldi-engagement',
    category: 'bridal',
    name: 'Haldi & Engagement Bridal Look',
    description:
      'Coordinated radiant makeup, hairstyling and draping crafted separately for haldi, sangeet or engagement functions.',
    duration: '90–120 mins',
    price: null,
    priceLabel: 'Price on request',
    image: mediaAssets.bridal,
    popular: true,
  },
  {
    id: 'family-wedding-group',
    category: 'bridal',
    name: 'Family & Bridesmaid Makeup Group',
    description:
      'Synchronized makeup, hairstyle and saree draping for mothers, sisters and wedding guests.',
    duration: 'Custom',
    price: null,
    priceLabel: 'Price on request',
    image: mediaAssets.bridal,
    popular: false,
  },

  // NAILS
  {
    id: 'ice-cream-manipedi',
    category: 'nails',
    name: 'Ice Cream Manicure & Pedicure',
    description:
      'A client-favourite indulgent mani-pedi ritual praised on Google Maps for its soothing feel and beautiful finish.',
    duration: '75 mins',
    price: null,
    priceLabel: 'Price on request',
    image: mediaAssets.nails,
    popular: true,
  },
  {
    id: 'crystal-manipedi',
    category: 'nails',
    name: 'Crystal Manicure & Pedicure',
    description:
      'Refreshing crystal soak, exfoliation, cuticle grooming and polished finishing for soft hands and feet.',
    duration: '60 mins',
    price: null,
    priceLabel: 'Price on request',
    image: mediaAssets.nails,
    popular: false,
  },
  {
    id: 'chocolate-manipedi',
    category: 'nails',
    name: 'Chocolate Manicure & Pedicure',
    description:
      'Rich, aromatic chocolate conditioning ritual that deeply softens skin and leaves a radiant glow.',
    duration: '65 mins',
    price: null,
    priceLabel: 'Price on request',
    image: mediaAssets.nails,
    popular: false,
  },

  // WAXING & THREADING
  {
    id: 'full-waxing',
    category: 'waxing',
    name: 'Hands, Underarms & Legs Waxing',
    description:
      'Hygienic, gentle waxing options for half/full hands, underarms and legs using clean single-use supplies.',
    duration: '40–60 mins',
    price: null,
    priceLabel: 'Price on request',
    image: mediaAssets.waxing,
    popular: false,
  },
  {
    id: 'threading-brows-face',
    category: 'waxing',
    name: 'Eyebrow & Full Face Threading',
    description:
      'Clean, symmetric brow shaping and gentle facial threading tailored to suit your natural features.',
    duration: '15–25 mins',
    price: null,
    priceLabel: 'Price on request',
    image: mediaAssets.waxing,
    popular: false,
  },
];

/**
 * FESTIVE GLOW PACKAGES (real prices verified from Google Maps Menu poster)
 * Note: Poster was originally for festive offers (Aug 2026) — verify current validity when booking.
 */
export const packages = [
  {
    id: 'pkg-999',
    name: 'Essential Refresh',
    price: 999,
    regularPrice: 2000,
    tag: 'Menu Poster Package',
    highlights: [
      'Fruit Clean Up',
      'Hands Wax & Underarms Wax',
      'Legs Wax',
      'FREE Eyebrow Threading',
    ],
  },
  {
    id: 'pkg-1999',
    name: 'Radiance Ritual',
    price: 1999,
    regularPrice: 3500,
    tag: 'Popular Choice',
    featured: true,
    highlights: [
      'Insta Glow Facial',
      'Full Hands, Underarms & Half Legs Wax',
      'Ayurvedic Hair Spa',
      'FREE Face Threading',
    ],
  },
  {
    id: 'pkg-2499',
    name: 'Crystal Luxe Glow',
    price: 2499,
    regularPrice: 5000,
    tag: 'Value Saver',
    highlights: [
      'Hyaluronic Facial',
      'Full Hands & Full Waxing',
      'Crystal Manicure & Pedicure',
      "L'Oréal Hair Spa",
      'FREE Face D-Tan',
    ],
  },
  {
    id: 'pkg-3499',
    name: 'Signature Hydra Indulgence',
    price: 3499,
    regularPrice: 7000,
    tag: 'Complete Pamper',
    highlights: [
      'Hydra Facial',
      'Chocolate Manicure & Pedicure',
      'Hands & Legs Waxing',
      'Kerashine Hair Spa',
      'FREE Head Massage',
    ],
  },
];

/**
 * BEAUTY ACADEMY COURSES
 * Students & reviewers confirm theory + real-person practical sessions and
 * supportive one-on-one mentoring. Specific syllabus names, durations & fees
 * are NOT listed publicly on Maps, so they are clearly marked as editable placeholders.
 */
export const academyCourses = [
  {
    id: 'course-foundation',
    title: '[Editable Course Name] — Complete Beauty Parlour Course',
    audience: 'Beginners & aspiring salon professionals',
    duration: '[Duration — e.g. Confirm via WhatsApp]',
    fee: '[Fees on enquiry]',
    isPlaceholder: true,
    highlights: [
      'Theory classes paired with guided practical sessions',
      'Live demonstration on real person before solo practice',
      'Skin, hair, threading, waxing & basic grooming essentials',
    ],
  },
  {
    id: 'course-bridal-mua',
    title: '[Editable Course Name] — Bridal & Party Makeup Artistry',
    audience: 'Aspiring bridal MUAs & makeup enthusiasts',
    duration: '[Duration — e.g. Confirm via WhatsApp]',
    fee: '[Fees on enquiry]',
    isPlaceholder: true,
    highlights: [
      'Skin-tone matching and natural, non-gaudy bridal finishes',
      'Hands-on practice sessions with personal trainer attention',
      'Hairstyling and traditional saree draping basics',
    ],
  },
  {
    id: 'course-hair-nails',
    title: '[Editable Course Name] — Hair, Spa & Nail Care Module',
    audience: 'Stylists upgrading salon-ready skills',
    duration: '[Duration — e.g. Confirm via WhatsApp]',
    fee: '[Fees on enquiry]',
    isPlaceholder: true,
    highlights: [
      'Salon hair colouring, keratin & relaxing spa workflows',
      'Manicure, pedicure and finishing techniques',
      'Client comfort, hygiene & consultation habits',
    ],
  },
];

/**
 * TEAM — ONLY real names verified from Google Maps reviews + editable placeholders.
 * Using neutral studio photography / monogram initials (never stock portraits as real staff).
 */
export const teamMembers = [
  {
    id: 'renu-pal',
    name: 'Renu Pal',
    role: 'Owner · Lead Bridal Makeup Artist & Academy Mentor',
    initials: 'RP',
    bio: 'Praised across wedding reviews for skin-tone-matched bridal looks (haldi, engagement & shaadi) and attentive theory-plus-practical academy teaching.',
    verified: true,
  },
  {
    id: 'mili-bharot',
    name: 'Mili Bharot',
    role: 'Massage & Relaxation Specialist',
    initials: 'MB',
    bio: 'Appreciated by guests for professional, calming and comfortable massage sessions.',
    verified: true,
  },
  {
    id: 'senior-stylist-placeholder',
    name: '[Team Member Name — Editable]',
    role: 'Senior Hair & Colour Specialist',
    initials: 'SP',
    bio: 'Add your stylist’s name, specialty and experience here inside src/data/salonData.js.',
    verified: false,
  },
  {
    id: 'nail-skin-placeholder',
    name: '[Team Member Name — Editable]',
    role: 'Skin & Nail Care Specialist',
    initials: 'SP',
    bio: 'Add your skincare or nail artist’s real details here before publishing.',
    verified: false,
  },
];

export const stylistsForBooking = [
  { id: 'any', label: 'Any available stylist' },
  { id: 'renu-pal', label: 'Renu Pal (Bridal & Makeup Lead)' },
  { id: 'mili-bharot', label: 'Mili Bharot (Massage & Care)' },
];

/**
 * VERBATIM REAL GOOGLE MAPS REVIEWS
 * Copied directly from SP Beauty Salon and Academy's Google Maps listing.
 */
export const realReviews = [
  {
    id: 'rev-latika',
    author: 'Latika Chugh',
    rating: 5,
    date: 'a year ago',
    tag: 'Bridal Makeup',
    text: 'Renu mam was makeup artist for my marriage. I loved the looks that she created for my haldi, engagement and shaadi. It exceeded my expectations. She does makeup which is according to your skin tone, it’s age appropriate and not too gaudy. Highly recommend for bridal makeup. Other services are also good and reasonably priced.',
  },
  {
    id: 'rev-bharti',
    author: 'Bharti Patel',
    rating: 5,
    date: '2 months ago',
    tag: 'Beauty Academy',
    text: 'I have learnt beauty course here.. Mam teaches really well both the theory and practical are available she gives demo on real person and as well as for me and she is very friendly I never hesitated to ask doubts, she gives her full attention and everyone here is very cooperative and humble.',
  },
  {
    id: 'rev-urvi',
    author: 'Urvi Naghera',
    rating: 5,
    date: '7 months ago',
    tag: 'Beauty Academy',
    text: 'Wonderful experience learning here! The trainers are supportive, teaching is professional, and the practical sessions are very helpful. A perfect place to build confidence and beauty skills. Highly recommended!',
  },
  {
    id: 'rev-sima',
    author: 'Sima Darji',
    rating: 5,
    date: '8 months ago',
    tag: 'Hair Colour & Skin',
    text: 'Amazing experience at this salon. The hair colour turned out exactly how I wanted and suitable and perfectly. The clean up was also very relaxing and made my skin feel fresh and clean. Staff was polite, professional and took good care of everything. Overall very satisfied with the service and would definitely visit again.',
  },
  {
    id: 'rev-sharu',
    author: 'Sharu',
    rating: 5,
    date: '2 months ago',
    tag: 'Mani-Pedi',
    text: "I'd definately go back here again. I'm very happy by the variety of manicure and pedicure they provide — I had ice cream mani-pedi and it felt amazing and was so beautiful looking wow.",
  },
  {
    id: 'rev-hiral',
    author: 'Hiral Dave',
    rating: 5,
    date: '5 months ago',
    tag: 'Hair Spa',
    text: 'I got hair spa and my hair feels like nothing before! Great staff, great vibe. Surely recommend it.',
  },
  {
    id: 'rev-lisha',
    author: 'Lisha Mohanani',
    rating: 5,
    date: '7 months ago',
    tag: 'Haircut & Head Massage',
    text: 'I had an amazing hair service at SP Beauty Salon. The staff is incredibly friendly, and the head massage was so relaxing. My new haircut turned out exactly how I wanted. Highly recommend!',
  },
  {
    id: 'rev-shreya',
    author: 'Shreya Mistry',
    rating: 5,
    date: 'a month ago',
    tag: 'Nails',
    text: 'It was great and the finishing is beautiful. Thank youuu.',
  },
];

export const reviewTopicChips = [
  { label: 'Polite Staff', count: 18 },
  { label: 'Hair Spa', count: 13 },
  { label: 'Hair Colour', count: 7 },
  { label: 'Wedding Makeup', count: 6 },
  { label: 'Beauty Course', count: 6 },
  { label: 'Relaxing Experience', count: 6 },
  { label: 'Keratin Treatment', count: 3 },
  { label: 'Practice Session', count: 3 },
];

/**
 * WORK GALLERY — Clearly labeled Real Maps Photos vs Sample Service Images.
 */
export const galleryItems = [
  {
    id: 'gal-1',
    title: 'Our Peacock-Teal Studio Interior',
    category: 'Salon Space',
    ...mediaAssets.interior,
  },
  {
    id: 'gal-2',
    title: 'Bodakdev Storefront — Only for Ladies',
    category: 'Salon Space',
    ...mediaAssets.exterior,
  },
  {
    id: 'gal-3',
    title: 'Bridal Lookbook Inspiration',
    category: 'Bridal',
    ...mediaAssets.bridal,
  },
  {
    id: 'gal-4',
    title: 'Glossy Hair Colour & Finish',
    category: 'Hair',
    ...mediaAssets.hairColour,
  },
  {
    id: 'gal-5',
    title: 'Hydrating Skin & Facial Rituals',
    category: 'Skin',
    ...mediaAssets.skinFacial,
  },
  {
    id: 'gal-6',
    title: 'Signature Mani-Pedi & Nail Finish',
    category: 'Nails',
    ...mediaAssets.nails,
  },
];

/**
 * INSTAGRAM SECTION PLACEHOLDERS
 * Real handle linked; posts are labeled preview tiles until connected/replaced
 * with real exported IG photos (never hotlinking Instagram CDN).
 */
export const instagramPosts = [
  {
    id: 'ig-1',
    caption: 'Real interior moments from our Bodakdev studio.',
    image: mediaAssets.interior,
    label: 'Real Salon Photo',
  },
  {
    id: 'ig-2',
    caption: 'Haldi, engagement & shaadi bridal enquiries open via WhatsApp.',
    image: mediaAssets.bridal,
    label: 'Sample Preview',
  },
  {
    id: 'ig-3',
    caption: 'Ice cream, crystal & chocolate mani-pedi rituals.',
    image: mediaAssets.nails,
    label: 'Sample Preview',
  },
  {
    id: 'ig-4',
    caption: 'Hands-on theory & real-person practical academy sessions.',
    image: mediaAssets.academy,
    label: 'Sample Preview',
  },
];

/**
 * FAQ
 */
export const faqs = [
  {
    question: 'Is SP Beauty Salon and Academy only for ladies?',
    answer:
      'Yes. We are an exclusively ladies’ salon and beauty academy in Bodakdev, Ahmedabad, offering a comfortable, private and welcoming environment for women.',
  },
  {
    question: 'Do I need to book an appointment in advance?',
    answer:
      'Walk-ins are welcome, and appointments are recommended — especially on weekends, festive seasons and for bridal makeup or hair colour/keratin sessions.',
  },
  {
    question: 'What are your opening hours?',
    answer:
      'We are open Monday through Sunday, from 10:00 AM to 9:00 PM. Festival or holiday timings may vary, so feel free to call or WhatsApp before visiting.',
  },
  {
    question: 'How do I check exact prices for individual services?',
    answer:
      'Our festive combo packages from our menu poster are shown transparently (₹999 to ₹3,499 — subject to current availability). For individual hair, skin, bridal or nail quotes, message us on WhatsApp or ask during booking.',
  },
  {
    question: 'What payment methods do you accept at the salon?',
    answer:
      'At the salon we accept Google Pay, debit cards and credit cards. Online payment on this preview website is strictly a demo — no real card details are collected and no money is charged.',
  },
  {
    question: 'How can I enquire about beauty academy courses and fees?',
    answer:
      'Tap any "Course Enquiry" button in the Academy section to open a pre-filled WhatsApp message directly with our team for upcoming batch dates, syllabus and fee details.',
  },
];

/**
 * DEMO OWNER LOGIN CREDENTIALS
 * Clearly labeled as demo only — static client-side preview with localStorage.
 */
export const ownerDemoCredentials = {
  email: 'owner@spbeautydemo.in',
  password: 'SPBeautyDemo@2026',
};

function offsetDateIso(daysOffset) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/**
 * PRELOADED SAMPLE BOOKINGS (clearly marked isSample: true)
 */
export const initialBookings = [
  {
    id: 'SP-842101',
    customerName: 'Nisha Patel (Sample)',
    phone: '98XXXXXX12',
    services: ['Radiance Ritual (Package)'],
    stylist: 'Any available stylist',
    date: offsetDateIso(0),
    timeSlot: '11:30 AM',
    amount: 1999,
    paymentMethod: 'Demo UPI / Google Pay',
    paymentStatus: 'Demo Paid',
    status: 'Confirmed',
    notes: 'Sample preloaded booking for dashboard preview.',
    createdAt: new Date().toISOString(),
    isSample: true,
  },
  {
    id: 'SP-842102',
    customerName: 'Komal Shah (Sample)',
    phone: '98XXXXXX45',
    services: ['Signature Hydra Indulgence (Package)'],
    stylist: 'Renu Pal (Bridal & Makeup Lead)',
    date: offsetDateIso(0),
    timeSlot: '02:00 PM',
    amount: 3499,
    paymentMethod: 'Pay at Salon',
    paymentStatus: 'Pay at Salon',
    status: 'Pending',
    notes: 'Sample preloaded booking — festive combo enquiry.',
    createdAt: new Date().toISOString(),
    isSample: true,
  },
  {
    id: 'SP-842103',
    customerName: 'Meera Joshi (Sample)',
    phone: '98XXXXXX78',
    services: ['Essential Refresh (Package)', 'Ice Cream Manicure & Pedicure'],
    stylist: 'Mili Bharot (Massage & Care)',
    date: offsetDateIso(-1),
    timeSlot: '04:30 PM',
    amount: 999,
    paymentMethod: 'Demo Card Payment',
    paymentStatus: 'Demo Paid',
    status: 'Completed',
    notes: 'Sample completed booking; mani-pedi quote confirmed in person.',
    createdAt: new Date().toISOString(),
    isSample: true,
  },
  {
    id: 'SP-842104',
    customerName: 'Pooja Desai (Sample)',
    phone: '98XXXXXX90',
    services: ['Crystal Luxe Glow (Package)'],
    stylist: 'Any available stylist',
    date: offsetDateIso(2),
    timeSlot: '12:30 PM',
    amount: 2499,
    paymentMethod: 'Pay at Salon',
    paymentStatus: 'Pay at Salon',
    status: 'Confirmed',
    notes: 'Sample upcoming booking.',
    createdAt: new Date().toISOString(),
    isSample: true,
  },
];

export const timeSlots = [
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '01:30 PM',
  '02:00 PM',
  '02:30 PM',
  '03:00 PM',
  '03:30 PM',
  '04:00 PM',
  '04:30 PM',
  '05:00 PM',
  '05:30 PM',
  '06:00 PM',
  '06:30 PM',
  '07:00 PM',
  '07:30 PM',
  '08:00 PM',
];
