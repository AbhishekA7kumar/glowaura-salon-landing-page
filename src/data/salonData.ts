export type ServiceCategory = 'all' | 'hair' | 'skin-makeup' | 'grooming';

export interface SalonService {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  priceFrom: number;
  duration: string;
  description: string;
  image?: string;
  imageAlt: string;
  isCustomPlate?: boolean;
  highlights: string[];
}

export interface BusinessStat {
  value: string;
  label: string;
  detail: string;
}

export interface BusinessHighlight {
  number: string;
  title: string;
  description: string;
}

export interface ExperienceReel {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  duration: string;
  category: string;
  coverImage: string;
  coverAlt: string;
  frames: {
    image: string;
    alt: string;
    caption: string;
  }[];
}

export interface SalonPackage {
  id: string;
  name: string;
  subtitle: string;
  regularPrice: number;
  discountedPrice: number;
  duration: string;
  featured?: boolean;
  badgeText?: string;
  includes: string[];
}

export interface RateMenuItem {
  name: string;
  detail: string;
  duration: string;
  price: number;
  serviceOption: string;
}

export interface Testimonial {
  id: string;
  name: string;
  service: string;
  date: string;
  rating: number;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SALON_CONTACT = {
  brandName: 'Atelier Velour',
  phoneDisplay: '+91 98204 11223',
  phoneHref: 'tel:+919820411223',
  whatsappNumber: '919820411223',
  email: 'hello@ateliervelour.in',
  addressLine1: '24 Linking Road, Bandra West',
  addressLine2: 'Mumbai, Maharashtra 400050',
  hoursPrimary: 'Tue – Sun: 10:00 AM – 8:30 PM',
  hoursSecondary: 'Monday: 11:00 AM – 7:00 PM',
  offerCode: 'VELOUR20',
  offerPercent: 20,
} as const;

export function buildWhatsAppLink(customMessage?: string): string {
  const defaultMsg =
    'Hello Atelier Velour, I would like to enquire about an appointment and claim the 20% first-visit offer (VELOUR20).';
  return `https://wa.me/${SALON_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    customMessage || defaultMsg
  )}`;
}

export const HERO_IMAGE = '/src/assets/images/hero_salon_lounge_1798110693335.jpg';

export const SALON_SERVICES: SalonService[] = [
  {
    id: 'haircut',
    title: 'Haircut',
    category: 'hair',
    categoryLabel: 'Hair',
    priceFrom: 800,
    duration: '45 min',
    description:
      'Precision cuts tailored to your face structure and daily routine, finished with a clarifying wash and blow-dry styling.',
    image: '/src/assets/images/service_haircut_1798110693846.jpg',
    imageAlt: 'Senior hairstylist performing a precision haircut inside Atelier Velour salon',
    highlights: ['Consultation', 'Wash & blow-dry'],
  },
  {
    id: 'hair-spa',
    title: 'Hair Spa',
    category: 'hair',
    categoryLabel: 'Hair',
    priceFrom: 1500,
    duration: '60 min',
    description:
      'Deep-conditioning botanical scalp therapy and steam infusion designed to restore softness, strength, and natural shine.',
    image: '/src/assets/images/service_hair_spa_1798110693169.jpg',
    imageAlt: 'Relaxing restorative hair spa scalp massage treatment in a quiet wash suite',
    highlights: ['Scalp massage', 'Keratin repair'],
  },
  {
    id: 'facial',
    title: 'Facial',
    category: 'skin-makeup',
    categoryLabel: 'Skin & Makeup',
    priceFrom: 1800,
    duration: '60 min',
    description:
      'Custom skin rejuvenation using gentle exfoliation, hydrating serums, and lymphatic massage for balanced, clear radiance.',
    image: '/src/assets/images/service_facial_1798110693947.jpg',
    imageAlt: 'Calm botanical facial treatment inside a minimalist linen-dressed salon room',
    highlights: ['Skin analysis', 'Hydrating mask'],
  },
  {
    id: 'hair-colour',
    title: 'Hair Colour',
    category: 'hair',
    categoryLabel: 'Hair',
    priceFrom: 2800,
    duration: '90–150 min',
    description:
      'Ammonia-free global colour, hand-painted balayage, dimension highlights, and seamless root touch-ups matched to your tone.',
    image: '/src/assets/images/service_hair_colour_1798110695394.jpg',
    imageAlt: 'Colourist hand-painting warm caramel balayage highlights with a brush',
    highlights: ['Shade matching', 'Gloss finish'],
  },
  {
    id: 'makeup',
    title: 'Makeup',
    category: 'skin-makeup',
    categoryLabel: 'Skin & Makeup',
    priceFrom: 3500,
    duration: '75–120 min',
    description:
      'Luminous HD party, editorial, and bridal artistry crafted to stay breathable, camera-ready, and true to your features.',
    image: '/src/assets/images/service_makeup_1798110694872.jpg',
    imageAlt: 'Makeup artist completing luminous natural glam makeup at a brass vanity mirror',
    highlights: ['Skin prep', 'HD finish'],
  },
  {
    id: 'grooming',
    title: 'Grooming',
    category: 'grooming',
    categoryLabel: 'Grooming',
    priceFrom: 600,
    duration: '30–60 min',
    description:
      'Bespoke beard sculpting, hot-towel classic shaves, eyebrow shaping, manicures, and pedicures for complete personal polish.',
    imageAlt: 'Bespoke unisex grooming engraving illustration depicting shears and comb',
    isCustomPlate: true,
    highlights: ['Beard sculpting', 'Mani & pedi'],
  },
];

export const BUSINESS_STATS: BusinessStat[] = [
  {
    value: '12,400+',
    label: 'Happy Clients',
    detail: 'Served across hair, skin & grooming since 2018',
  },
  {
    value: '4.9 / 5',
    label: 'Average Rating',
    detail: 'From 2,140+ verified client reviews',
  },
  {
    value: '18',
    label: 'Senior Specialists',
    detail: 'Certified stylists, colourists & aestheticians',
  },
  {
    value: '94%',
    label: 'Repeat Clients',
    detail: 'Return within 90 days of their first visit',
  },
];

export const BUSINESS_HIGHLIGHTS: BusinessHighlight[] = [
  {
    number: '01',
    title: 'Certified Luxury Formulations',
    description: 'Ammonia-free hair colour and dermatologist-tested skincare chosen for lasting hair and skin health.',
  },
  {
    number: '02',
    title: 'Hospital-Grade Hygiene',
    description: 'Single-use linens and UV-sterilized shears, combs, and grooming tools prepared fresh for every client.',
  },
  {
    number: '03',
    title: 'Unisex Consultations',
    description: 'Dedicated styling guidance tailored individually for men and women before any service begins.',
  },
  {
    number: '04',
    title: 'Upfront Transparent Pricing',
    description: 'Every rate is discussed before we start—no hidden add-ons, with 20% off your first visit.',
  },
];

export const EXPERIENCE_REELS: ExperienceReel[] = [
  {
    id: 'studio-tour',
    index: '01',
    title: 'Inside Atelier Velour',
    subtitle: 'Architectural interiors & calm lighting',
    duration: '0:42',
    category: 'Studio Tour',
    coverImage: HERO_IMAGE,
    coverAlt: 'Wide architectural view of Atelier Velour salon lounge with brass mirrors',
    frames: [
      {
        image: HERO_IMAGE,
        alt: 'Atelier Velour main styling lounge with arched backlit brass mirrors',
        caption: 'Designed for calm, unhurried appointments from arrival to finish.',
      },
      {
        image: '/src/assets/images/service_hair_spa_1798110693169.jpg',
        alt: 'Quiet hair spa wash suite with warm diffused lighting',
        caption: 'Dedicated acoustic wash suites for deeply restorative scalp rituals.',
      },
      {
        image: '/src/assets/images/service_facial_1798110693947.jpg',
        alt: 'Private linen-dressed facial suite',
        caption: 'Private treatment suites dressed in fresh organic cotton linens.',
      },
    ],
  },
  {
    id: 'precision-hair',
    index: '02',
    title: 'Precision Haircut & Colour',
    subtitle: 'Tailored cuts & hand-painted balayage',
    duration: '0:55',
    category: 'Hair Artistry',
    coverImage: '/src/assets/images/service_haircut_1798110693846.jpg',
    coverAlt: 'Senior hairstylist performing a precision haircut with matte shears',
    frames: [
      {
        image: '/src/assets/images/service_haircut_1798110693846.jpg',
        alt: 'Precision scissor haircut consultation and execution',
        caption: 'Every cut begins with texture mapping and face-shape consultation.',
      },
      {
        image: '/src/assets/images/service_hair_colour_1798110695394.jpg',
        alt: 'Balayage hair colourist hand-painting caramel highlights',
        caption: 'Hand-painted dimensional tones using ammonia-free salon formulas.',
      },
    ],
  },
  {
    id: 'spa-facial',
    index: '03',
    title: 'Hair Spa & Skin Rituals',
    subtitle: 'Deep repair & botanical facial care',
    duration: '0:48',
    category: 'Wellness',
    coverImage: '/src/assets/images/service_hair_spa_1798110693169.jpg',
    coverAlt: 'Therapist performing a soothing hair spa scalp massage',
    frames: [
      {
        image: '/src/assets/images/service_hair_spa_1798110693169.jpg',
        alt: 'Warm botanical cream hair spa scalp massage',
        caption: 'Targeted massage techniques paired with nutrient-rich botanical masks.',
      },
      {
        image: '/src/assets/images/service_facial_1798110693947.jpg',
        alt: 'Hydrating facial serum application in quiet salon room',
        caption: 'Gentle skin-barrier restoration for luminous, natural clarity.',
      },
    ],
  },
  {
    id: 'makeup-artistry',
    index: '04',
    title: 'Makeup & Event Prep',
    subtitle: 'Camera-ready bridal & occasion finishes',
    duration: '0:51',
    category: 'Artistry',
    coverImage: '/src/assets/images/service_makeup_1798110694872.jpg',
    coverAlt: 'Makeup artist perfecting luminous natural makeup in warm vanity lighting',
    frames: [
      {
        image: '/src/assets/images/service_makeup_1798110694872.jpg',
        alt: 'Bridal and occasion makeup session at a lit brass mirror',
        caption: 'Breathable HD makeup tailored for studio photography and evening light.',
      },
      {
        image: '/src/assets/images/service_hair_colour_1798110695394.jpg',
        alt: 'Glossy brunette hair prepped for event styling',
        caption: 'Coordinated hair prep and glossy styling finishes for complete balance.',
      },
    ],
  },
];

export const SALON_PACKAGES: SalonPackage[] = [
  {
    id: 'glow-refresh',
    name: 'Glow & Refresh',
    subtitle: 'Ideal for routine monthly hair & skin maintenance.',
    regularPrice: 3125,
    discountedPrice: 2500,
    duration: '90 min',
    includes: [
      'Unisex precision haircut & styling',
      'Botanical express glow facial',
      'Relaxing neck & shoulder massage',
      'Clarifying wash & blow-dry finish',
      'Complimentary herbal tea or espresso',
    ],
  },
  {
    id: 'complete-ritual',
    name: 'Complete Unisex Ritual',
    subtitle: 'Our signature head-to-toe restorative salon experience.',
    regularPrice: 6250,
    discountedPrice: 5000,
    duration: '150 min',
    featured: true,
    badgeText: 'Most Popular',
    includes: [
      'Senior stylist haircut & styling finish',
      'Deep repair keratin hair spa with steam',
      'Radiance cleansing botanical facial',
      'Classic spa manicure & pedicure',
      'Scalp assessment & home-care guidance',
    ],
  },
  {
    id: 'occasion-session',
    name: 'Occasion & Makeup Session',
    subtitle: 'Camera-ready styling for weddings, parties & shoots.',
    regularPrice: 8125,
    discountedPrice: 6500,
    duration: '120 min',
    includes: [
      'Personal makeup or grooming consultation',
      'HD event makeup or full executive grooming',
      'Custom hair styling, blowout or updo',
      'Pre-event skin hydration prep mask',
      'Mini touch-up kit for lasting wear',
    ],
  },
];

export const RATE_MENU: Record<'hair-colour' | 'skin-makeup-grooming', RateMenuItem[]> = {
  'hair-colour': [
    {
      name: 'Precision Haircut (Women)',
      detail: 'Consultation, wash, cut & signature blow-dry',
      duration: '50 min',
      price: 1200,
      serviceOption: 'Haircut',
    },
    {
      name: 'Precision Haircut (Men)',
      detail: 'Tailored scissor or fade cut with scalp rinse',
      duration: '35 min',
      price: 800,
      serviceOption: 'Haircut',
    },
    {
      name: 'Keratin Repair Hair Spa',
      detail: 'Deep conditioning mask, steam & scalp massage',
      duration: '60 min',
      price: 1500,
      serviceOption: 'Hair Spa',
    },
    {
      name: 'Global Hair Colour',
      detail: 'Ammonia-free rich even colour with gloss finish',
      duration: '90 min',
      price: 2800,
      serviceOption: 'Hair Colour',
    },
    {
      name: 'Balayage / Highlights',
      detail: 'Hand-painted dimension matched to skin undertone',
      duration: '150 min',
      price: 4900,
      serviceOption: 'Hair Colour',
    },
    {
      name: 'Root Touch-Up & Gloss',
      detail: 'Seamless grey coverage and tone refreshment',
      duration: '60 min',
      price: 1800,
      serviceOption: 'Hair Colour',
    },
  ],
  'skin-makeup-grooming': [
    {
      name: 'Botanical Radiance Facial',
      detail: 'Deep cleanse, serum infusion & calming mask',
      duration: '60 min',
      price: 1800,
      serviceOption: 'Facial',
    },
    {
      name: 'Hydra-Boost Skin Therapy',
      detail: 'Intensive barrier hydration for tired, dull skin',
      duration: '75 min',
      price: 2900,
      serviceOption: 'Facial',
    },
    {
      name: 'HD Party & Event Makeup',
      detail: 'Long-wear natural glam tailored to your outfit',
      duration: '75 min',
      price: 3500,
      serviceOption: 'Makeup',
    },
    {
      name: 'Bridal Signature Makeup',
      detail: 'Trial consult, HD base, draping & lash styling',
      duration: '120 min',
      price: 12500,
      serviceOption: 'Makeup',
    },
    {
      name: 'Beard Sculpt & Hot Towel Shave',
      detail: 'Straight-razor detailing with soothing balm',
      duration: '35 min',
      price: 600,
      serviceOption: 'Grooming',
    },
    {
      name: 'Classic Spa Mani-Pedi Combo',
      detail: 'Cuticle care, exfoliation, massage & neat polish',
      duration: '60 min',
      price: 1600,
      serviceOption: 'Grooming',
    },
  ],
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Ananya Deshmukh',
    service: 'Hair Colour & Haircut',
    date: 'February 2026',
    rating: 5,
    quote:
      'I wanted soft caramel balayage without drying out my curls. The colourist tested a strand first, explained the upkeep honestly, and the finish looks effortless even two months later.',
  },
  {
    id: 't2',
    name: 'Rohan Kulkarni',
    service: 'Haircut & Grooming',
    date: 'March 2026',
    rating: 5,
    quote:
      'Finally a unisex salon where men’s grooming gets the same care and precision as styling. My haircut holds its shape effortlessly and the hot-towel beard sculpt is consistently sharp.',
  },
  {
    id: 't3',
    name: 'Meera Nair',
    service: 'Facial & Hair Spa',
    date: 'January 2026',
    rating: 5,
    quote:
      'Booked the Complete Unisex Ritual with the first-visit 20% offer. The wash suite is whisper quiet, products feel genuinely gentle on sensitive skin, and my hair stayed glossy for weeks.',
  },
  {
    id: 't4',
    name: 'Kabir Verma',
    service: 'Hair Spa & Facial',
    date: 'December 2025',
    rating: 5,
    quote:
      'Clean tools opened right in front of you, zero pushy upselling, and appointments start on time. Easily the calmest grooming lounge I have visited in Bandra.',
  },
  {
    id: 't5',
    name: 'Priya Subramanian',
    service: 'Occasion Makeup',
    date: 'February 2026',
    rating: 5,
    quote:
      'My reception makeup felt weightless for over eight hours and looked natural in both outdoor daylight and flash photos. Everyone kept complimenting the subtle glow.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-discount',
    question: 'How do I claim the 20% first-visit discount?',
    answer:
      'Simply submit the appointment enquiry form at the top of this page with the pre-applied code VELOUR20, or mention the code on WhatsApp when confirming your slot. The 20% discount applies automatically to any first-visit service or featured package.',
  },
  {
    id: 'faq-unisex',
    question: 'Do you cater to both men and women?',
    answer:
      'Yes, Atelier Velour is a full-service unisex salon. Our team includes specialists trained across men’s and women’s haircuts, beard sculpting, hair colour, restorative hair spas, facials, and occasion makeup.',
  },
  {
    id: 'faq-booking',
    question: 'How far in advance should I book an appointment?',
    answer:
      'For weekday haircuts, hair spas, or grooming, 24 hours’ notice is usually sufficient. For weekends, hair colour transformations, and event or bridal makeup, we recommend booking 3 to 7 days in advance to secure your preferred specialist.',
  },
  {
    id: 'faq-products',
    question: 'Which hair and skincare brands do you use?',
    answer:
      'We work exclusively with certified, ammonia-free hair colour systems, sulfate-free keratin repair treatments, and dermatologist-tested botanical facial formulations tailored to Indian hair textures and skin types.',
  },
  {
    id: 'faq-reschedule',
    question: 'Can I reschedule or cancel my appointment?',
    answer:
      'Of course. You can reschedule or cancel free of charge up to 4 hours before your appointment by calling our front desk or sending a quick message on WhatsApp.',
  },
  {
    id: 'faq-packages',
    question: 'Can I customize a package for bridal or group grooming?',
    answer:
      'Yes. Mention your event date and group size in the enquiry notes field or message us on WhatsApp, and our salon manager will put together a custom schedule and bundled pricing.',
  },
];

export const SERVICE_FORM_OPTIONS = [
  'Haircut',
  'Hair Spa',
  'Facial',
  'Hair Colour',
  'Makeup',
  'Grooming',
  'Glow & Refresh Package',
  'Complete Unisex Ritual Package',
  'Occasion & Makeup Session Package',
] as const;

export const TIME_SLOTS = [
  'Morning (10:00 AM – 1:00 PM)',
  'Afternoon (1:00 PM – 5:00 PM)',
  'Evening (5:00 PM – 8:30 PM)',
] as const;

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
