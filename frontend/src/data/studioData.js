import kiaanLogo from '../assets/images/kiaan-logo.png';
import strengthFloorImg from '../assets/images/strength-floor.jpg';
import racksCablesImg from '../assets/images/racks-cables.jpg';
import conquerCardioImg from '../assets/images/conquer-cardio.jpg';
import treadmillAthleteImg from '../assets/images/treadmill-athlete.jpg';
import machinesFunctionalImg from '../assets/images/machines-functional.jpg';
import inbodyScannerImg from '../assets/images/inbody-scanner.jpg';

export const BRAND = {
  name: 'KIAAN FITNESS STUDIO',
  shortName: 'KIAAN',
  subtitle: 'FITNESS STUDIO',
  tagline: 'FORGE YOUR BEST SELF.',
  positioning: 'Strength • Transformation • Performance • Lifestyle',
  logo: kiaanLogo,
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Membership', href: '#membership' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_MEDIA = [
  {
    id: 'conquer',
    image: conquerCardioImg,
    alt: 'KIAAN Fitness Studio CONQUER mural, commercial treadmills, curved runner, and SkiErg bay',
    caption: 'CONQUER CONDITIONING BAY',
  },
  {
    id: 'strength',
    image: strengthFloorImg,
    alt: 'KIAAN Fitness Studio free weights, dumbbell rack, benches, and plate-loaded floor',
    caption: 'MAIN STRENGTH FLOOR',
  },
  {
    id: 'racks',
    image: racksCablesImg,
    alt: 'KIAAN Fitness Studio power racks, functional cable towers, and gold-lit mirrors',
    caption: 'POWER RACKS & CABLES',
  },
];

export const STUDIO_METRICS = [
  {
    id: 'zones',
    value: 5,
    suffix: '+',
    label: 'Dedicated Training Zones',
    detail: 'Free weights, racks, cardio, functional & InBody',
  },
  {
    id: 'inbody',
    value: 10,
    suffix: '+',
    label: 'InBody Biometric Metrics',
    detail: 'Muscle mass, body fat %, visceral fat & metabolic age',
  },
  {
    id: 'programs',
    value: 7,
    suffix: '',
    label: 'Goal-Driven Programs',
    detail: 'Customizable training tracks for every fitness level',
  },
  {
    id: 'focus',
    value: 100,
    suffix: '%',
    label: 'Progress & Discipline Focus',
    detail: 'Structured environment built around real results',
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Purpose-Built Training Floor',
    description:
      'Every square foot is organized for uninterrupted flow—from full-length mirrored dumbbell runs and heavy racks to dedicated conditioning lanes.',
  },
  {
    title: 'Data-Backed Assessment',
    description:
      'Equipped with an on-floor InBody analyzer to benchmark muscle mass, body fat percentage, and segmental progress instead of relying on guesswork.',
  },
  {
    title: 'Disciplined Atmosphere',
    description:
      'Architectural lighting, commercial-grade equipment, and a motivating training culture designed for people serious about building strength.',
  },
];

// Editable fitness programs list — confirm/adjust offerings per studio schedule
export const PROGRAMS = [
  {
    id: 'strength-training',
    name: 'Strength Training',
    category: 'Strength',
    confirmed: true,
    duration: '60 Min Sessions',
    intensity: 'Progressive Overload',
    image: strengthFloorImg,
    alt: 'Free weights and strength training benches at KIAAN Fitness Studio',
    shortDesc:
      'Barbell, dumbbell, and plate-loaded progressions focused on raw strength, posture, and joint stability.',
    highlights: [
      'Full dumbbell range & adjustable benches',
      'Olympic bars, racks & plate-loaded stations',
      'Structured rep & load progression',
    ],
  },
  {
    id: 'muscle-building',
    name: 'Muscle Building',
    category: 'Hypertrophy',
    confirmed: true,
    duration: '60–75 Min',
    intensity: 'Hypertrophy Split',
    image: racksCablesImg,
    alt: 'Power racks and cable machines for hypertrophy at KIAAN Fitness Studio',
    shortDesc:
      'Targeted hypertrophy training utilizing selectorized machines, cable stacks, and controlled mechanical tension.',
    highlights: [
      'Pin-loaded isolation & compound stations',
      'Multi-angle cable tower versatility',
      'Track lean mass gains via InBody scans',
    ],
  },
  {
    id: 'weight-loss',
    name: 'Weight Loss',
    category: 'Transformation',
    confirmed: true,
    duration: '45–60 Min',
    intensity: 'Metabolic Burn',
    image: inbodyScannerImg,
    alt: 'InBody body composition scanner at KIAAN Fitness Studio',
    shortDesc:
      'Fat-loss programming pairing resistance work and high-output conditioning with regular InBody composition checks.',
    highlights: [
      'Body fat %, BMI & visceral fat tracking',
      'Combined strength & cardio intervals',
      'Sustainable habit & pacing guidance',
    ],
  },
  {
    id: 'cardio-training',
    name: 'Cardio Training',
    category: 'Endurance',
    confirmed: true,
    duration: '30–45 Min',
    intensity: 'Heart Rate Zones',
    image: conquerCardioImg,
    alt: 'Touchscreen treadmills, curved sprint runner, and SkiErg at KIAAN Fitness Studio',
    shortDesc:
      'High-performance endurance sessions on touchscreen treadmills, curved non-motorized sprint decks, and SkiErg.',
    highlights: [
      'Motorized console treadmills & sprint deck',
      'SkiErg upper-body aerobic power',
      'Stamina & recovery conditioning',
    ],
  },
  {
    id: 'functional-training',
    name: 'Functional Training',
    category: 'Performance',
    confirmed: true,
    duration: '50 Min',
    intensity: 'Athletic Conditioning',
    image: machinesFunctionalImg,
    alt: 'Kettlebells, medicine balls, punching bags, and functional floor at KIAAN Fitness Studio',
    shortDesc:
      'Dynamic full-body movement using kettlebells, medicine balls, heavy boxing bags, and multi-planar drills.',
    highlights: [
      'Kettlebells & slam/medicine ball bay',
      'Heavy punching bag conditioning',
      'Core power, agility & mobility',
    ],
  },
  {
    id: 'personal-training',
    name: 'Personal Training',
    category: '1-on-1 Coaching',
    confirmed: false, // Editable: confirm availability & coach tiers with owner
    duration: 'Custom Schedule',
    intensity: 'Tailored 1-on-1',
    image: treadmillAthleteImg,
    alt: 'Athlete training on treadmill under hexagonal lights at KIAAN Fitness Studio',
    shortDesc:
      'Dedicated one-on-one coaching customized around your biomechanics, schedule, and transformation timeline.',
    highlights: [
      'Personalized form & technique cues',
      'Custom workout & recovery roadmap',
      'Editable package options (confirm at desk)',
    ],
  },
  {
    id: 'group-fitness',
    name: 'Group Fitness',
    category: 'Community',
    confirmed: false, // Editable: confirm class timings with studio owner
    duration: '45 Min',
    intensity: 'High Energy',
    image: conquerCardioImg,
    alt: 'Group conditioning zone with CONQUER mural at KIAAN Fitness Studio',
    shortDesc:
      'High-energy small-group conditioning circuits built to keep accountability sharp and motivation high.',
    highlights: [
      'Team-driven circuit pacing',
      'Scalable for beginner to advanced levels',
      'Schedule customizable per batch timings',
    ],
  },
];

export const WHY_CHOOSE_FEATURES = [
  {
    id: 'equipment',
    icon: 'Dumbbell',
    title: 'Modern Gym Equipment',
    description:
      'Commercial free weights, racks, selectorized machines, curved sprint runners, SkiErg, and InBody composition diagnostics.',
  },
  {
    id: 'environment',
    icon: 'ShieldCheck',
    title: 'Professional Training Environment',
    description:
      'Clean, well-lit, mirrored training zones engineered for focus, safety, and serious daily execution.',
  },
  {
    id: 'goals',
    icon: 'Target',
    title: 'Goal-Oriented Fitness',
    description:
      'Programs structured around tangible milestones—whether building lean mass, dropping body fat, or improving stamina.',
  },
  {
    id: 'attention',
    icon: 'UserCheck',
    title: 'Personal Attention',
    description:
      'Guidance focused on proper exercise mechanics, sustainable pacing, and individual readiness.',
  },
  {
    id: 'community',
    icon: 'Users',
    title: 'Supportive Fitness Community',
    description:
      'Train alongside disciplined members who push consistency and celebrate measurable effort.',
  },
  {
    id: 'progress',
    icon: 'TrendingUp',
    title: 'Focus on Progress',
    description:
      'Regular check-ins and InBody metrics keep your muscle, fat, and strength trajectory crystal clear.',
  },
];

// Editable placeholder trainer profiles — replace with confirmed coach photos, names, and bios
export const TRAINERS = [
  {
    id: 'coach-1',
    isPlaceholder: true,
    name: 'Head Strength Coach',
    role: 'Strength & Hypertrophy',
    experience: 'Profile Editable — Add Years',
    bio: 'Placeholder coach card ready for your confirmed trainer photo, credentials, and training philosophy.',
    specialties: ['Barbell Mechanics', 'Progressive Overload'],
    socials: { instagram: '#contact', linkedin: '#contact' },
  },
  {
    id: 'coach-2',
    isPlaceholder: true,
    name: 'Transformation Specialist',
    role: 'Body Recomposition & InBody',
    experience: 'Profile Editable — Add Years',
    bio: 'Placeholder coach card ready for your confirmed trainer photo, specialization, and member guidance approach.',
    specialties: ['Fat Loss Strategy', 'InBody Analysis'],
    socials: { instagram: '#contact', linkedin: '#contact' },
  },
  {
    id: 'coach-3',
    isPlaceholder: true,
    name: 'Conditioning & Mobility Coach',
    role: 'Cardio & Functional Training',
    experience: 'Profile Editable — Add Years',
    bio: 'Placeholder coach card ready for your confirmed trainer photo, functional drills focus, and session details.',
    specialties: ['Kettlebell Conditioning', 'Endurance'],
    socials: { instagram: '#contact', linkedin: '#contact' },
  },
];

// 100% authentic uploaded KIAAN FITNESS STUDIO photographs
export const FACILITIES = [
  {
    id: 'strength-floor',
    title: 'Free Weights & Dumbbell Zone',
    tag: 'Strength Floor',
    image: strengthFloorImg,
    alt: 'KIAAN Fitness Studio main free weights area with full dumbbell rack and mirrors',
    description:
      'Expansive rubberized strength floor featuring a full-length dumbbell rack, heavy benches, full-wall mirrors, and architectural LED ceiling lighting.',
    highlights: ['Full Dumbbell Rack', 'Adjustable & Flat Benches', 'Mirrored Form Check Wall'],
  },
  {
    id: 'racks-cables',
    title: 'Power Racks, Plate-Loaded & Cable Bay',
    tag: 'Heavy Lifting',
    image: racksCablesImg,
    alt: 'KIAAN Fitness Studio squat racks, hip thrust, back extension, and cable crossover tower',
    description:
      'Dedicated compound lifting stations including power racks, hip thrust and back extension benches, and multi-station cable crossover towers.',
    highlights: ['Multi-Cable Functional Tower', 'Squat & Bench Racks', 'Glute & Lower-Back Stations'],
  },
  {
    id: 'conquer-cardio',
    title: 'CONQUER Cardio & Combat Zone',
    tag: 'Cardio & Conditioning',
    image: conquerCardioImg,
    alt: 'KIAAN Fitness Studio CONQUER mural behind treadmills, curved runner, SkiErg, and heavy bag',
    description:
      'Signature black-and-gold KIAAN CONQUER mural framing commercial touchscreen treadmills, a curved non-motorized sprint runner, SkiErg, and heavy punching bag.',
    highlights: ['Touchscreen Treadmills', 'Curved Sprint Deck', 'SkiErg & Heavy Bag'],
  },
  {
    id: 'machines-functional',
    title: 'Pin-Loaded Machines & Kettlebell Corner',
    tag: 'Machines & Functional',
    image: machinesFunctionalImg,
    alt: 'KIAAN Fitness Studio seated biceps triceps machines, functional stations, and kettlebells',
    description:
      'Ergonomic selectorized machines (including Seated Biceps & Triceps and shoulder stations) alongside neatly racked kettlebells, medicine balls, and plyo boxes.',
    highlights: ['Selectorized Strength Line', 'Kettlebell & Med Ball Rack', 'Boxing & Functional Corner'],
  },
  {
    id: 'inbody-station',
    title: 'InBody Body Composition Station',
    tag: 'Diagnostics',
    image: inbodyScannerImg,
    alt: 'InBody body composition analyzer and Key Measurements poster at KIAAN Fitness Studio',
    description:
      'Dedicated InBody assessment corner tracking Weight, Muscle Mass, Body Fat %, BMI, Segmental Muscle, Body Water, Visceral Fat, Bone Mass, Metabolic Age, and InBody Score.',
    highlights: ['Muscle & Fat % Analysis', 'Segmental Muscle Balance', 'Metabolic Age & InBody Score'],
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    category: 'Cardio & Conditioning',
    title: 'CONQUER Cardio & SkiErg Bay',
    image: conquerCardioImg,
    alt: 'KIAAN Fitness Studio CONQUER wall mural with treadmills, curved runner, SkiErg, and punching bag',
    aspect: 'wide',
  },
  {
    id: 'gal-2',
    category: 'Strength Floor',
    title: 'Free Weights & Dumbbell Run',
    image: strengthFloorImg,
    alt: 'Wide interior view of KIAAN Fitness Studio dumbbell rack, benches, and motivational wall art',
    aspect: 'wide',
  },
  {
    id: 'gal-3',
    category: 'Diagnostics',
    title: 'InBody Assessment Station',
    image: inbodyScannerImg,
    alt: 'InBody body composition analyzer and Know Your Body measurements chart at KIAAN',
    aspect: 'tall',
  },
  {
    id: 'gal-4',
    category: 'Strength Floor',
    title: 'Power Racks & Cable Crossover',
    image: racksCablesImg,
    alt: 'Power racks, plate-loaded machines, and gold-lit mirrors at KIAAN Fitness Studio',
    aspect: 'wide',
  },
  {
    id: 'gal-5',
    category: 'Cardio & Conditioning',
    title: 'Treadmill Zone & Hex Lighting',
    image: treadmillAthleteImg,
    alt: 'Member training on treadmill under hexagonal ceiling LEDs at KIAAN Fitness Studio',
    aspect: 'tall',
  },
  {
    id: 'gal-6',
    category: 'Machines & Functional',
    title: 'Selectorized Line & Kettlebells',
    image: machinesFunctionalImg,
    alt: 'Seated Biceps and Triceps machines, kettlebells, and medicine balls at KIAAN',
    aspect: 'wide',
  },
];

export const INBODY_METRICS = [
  'Weight & Muscle Mass',
  'Body Fat % & BMI',
  'Segmental Muscle Analysis',
  'Body Water Balance',
  'Visceral Fat Level',
  'Bone Mass & Metabolic Age',
];

// Editable membership plans — update prices & inclusions with confirmed gym rates
export const MEMBERSHIP_PLANS = [
  {
    id: 'monthly',
    name: 'Monthly',
    duration: '1 Month',
    pricePlaceholder: '₹2,499*',
    billingNote: 'Placeholder rate — confirm at reception',
    recommended: false,
    description: 'Flexible month-to-month access to build your routine.',
    features: [
      'Full access to Strength & Cardio zones',
      'Functional, Kettlebell & Heavy Bag bay',
      'Initial floor orientation & safety briefing',
      'Locker & hydration station access',
    ],
  },
  {
    id: 'quarterly',
    name: 'Quarterly',
    duration: '3 Months',
    pricePlaceholder: '₹6,499*',
    billingNote: 'Placeholder rate — confirm at reception',
    recommended: false,
    description: 'Ideal 90-day commitment block to see visible strength gains.',
    features: [
      'Everything in Monthly Membership',
      'Baseline & 90-day InBody composition scan',
      'Goal-aligned workout split guidance',
      'Priority slot for trainer check-ins',
    ],
  },
  {
    id: 'half-yearly',
    name: 'Half-Yearly',
    duration: '6 Months',
    pricePlaceholder: '₹11,499*',
    billingNote: 'Placeholder rate — confirm at reception',
    recommended: true,
    badge: 'RECOMMENDED',
    description: 'Our signature transformation window for lasting physique results.',
    features: [
      'Full 6-month unlimited studio access',
      'Monthly InBody composition tracking',
      'Structured strength & conditioning roadmap',
      'Member challenge & assessment priority',
    ],
  },
  {
    id: 'yearly',
    name: 'Yearly',
    duration: '12 Months',
    pricePlaceholder: '₹19,999*',
    billingNote: 'Placeholder rate — confirm at reception',
    recommended: false,
    description: 'Maximum value for dedicated year-round lifestyle training.',
    features: [
      'Full 12-month unlimited studio access',
      'Regular InBody diagnostics & reviews',
      'Best effective monthly rate',
      'Full access to all confirmed floor zones',
    ],
  },
];

// Editable testimonial slots — replace with verified client feedback only
export const TESTIMONIALS = [
  {
    id: 'review-1',
    isPlaceholder: true,
    memberName: 'Verified Member Slot 01',
    track: 'Strength & Muscle Building',
    quote:
      'Replace this slot with approved feedback from a KIAAN Fitness Studio member—highlighting equipment quality, atmosphere, and personal progress.',
    verifiedRating: null,
  },
  {
    id: 'review-2',
    isPlaceholder: true,
    memberName: 'Verified Member Slot 02',
    track: 'Body Transformation & InBody',
    quote:
      'Replace this slot with a verified member story describing how regular workouts and InBody tracking helped keep their routine consistent.',
    verifiedRating: null,
  },
  {
    id: 'review-3',
    isPlaceholder: true,
    memberName: 'Verified Member Slot 03',
    track: 'Cardio & Functional Conditioning',
    quote:
      'Replace this slot with an authentic review from a member training in the CONQUER cardio and functional conditioning zones.',
    verifiedRating: null,
  },
];

// Verified studio contact details
export const CONTACT_INFO = {
  addressLine1:
    '40, 100 Feet Rd, Above Union Bank of India, Muniswami Reddy Layout',
  addressLine2:
    'Balaji Layout, Subaiya Reddy Layout, Banaswadi, Bengaluru, Karnataka – 560043',
  phoneDisplay: '09538528777',
  phoneHref: 'tel:09538528777',
  whatsappNumber: '919538528777',
  whatsappMessage:
    'Hello KIAAN Fitness Studio, I would like to enquire about membership plans and a studio visit.',
  email: 'info@kiaanfitnessstudio.com',
  hours: [
    { day: 'Monday – Saturday', time: '5:30 AM – 10:00 PM (Editable)' },
    { day: 'Sunday', time: '7:00 AM – 1:00 PM (Editable)' },
  ],
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=40,+100+Feet+Rd,+Above+Union+Bank+of+India,+Muniswami+Reddy+Layout,+Balaji+Layout,+Subaiya+Reddy+Layout,+Banaswadi,+Bengaluru,+Karnataka+560043',
  mapsEmbedQuery:
    '40,+100+Feet+Rd,+Above+Union+Bank+of+India,+Muniswami+Reddy+Layout,+Balaji+Layout,+Subaiya+Reddy+Layout,+Banaswadi,+Bengaluru,+Karnataka+560043',
  socials: [
    { label: 'Instagram', href: '#contact' },
    { label: 'YouTube', href: '#contact' },
    { label: 'Facebook', href: '#contact' },
  ],
};
