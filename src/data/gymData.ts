export const CLUB_INFO = {
  name: 'Safari Gym',
  rating: '4.4',
  reviewCount: 380,
  address: 'Basement Safari Mall, Safari Villas, Rawalpindi, 46000, Pakistan',
  shortAddress: 'Basement Safari Mall, Safari Villas, Rawalpindi',
  plusCode: 'H4F5+JH Rawalpindi, Pakistan',
  phoneDisplay: '+92 51 5707083',
  phoneHref: 'tel:+92515707083',
  whatsappDigits: '92515707083',
  hoursSummary: 'Open Daily · Closes 10:30 PM',
  hoursDetail: [
    { days: 'Monday – Saturday', time: '6:00 AM – 10:30 PM' },
    { days: 'Sunday', time: '8:00 AM – 10:30 PM' },
  ],
  accessibility: 'Wheelchair accessible entrance',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Safari+Gym+Basement+Safari+Mall+Safari+Villas+Rawalpindi',
};

export const IMAGES = {
  hero: '/src/assets/images/safari_hero_gym_1796218095286.jpg',
  strength: '/src/assets/images/safari_strength_floor_1796218095981.jpg',
  cardio: '/src/assets/images/safari_cardio_wing_1796218096128.jpg',
  coaching: '/src/assets/images/safari_coaching_session_1796218334921.jpg',
  supplements: '/src/assets/images/safari_supplement_bar_1796218097712.jpg',
};

export interface TrainingZone {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  specs: string[];
  image: string;
  featured?: boolean;
}

export const TRAINING_ZONES: TrainingZone[] = [
  {
    id: 'strength',
    index: '01.',
    title: 'Olympic Strength & Free-Weight Floor',
    subtitle: 'Power Racks · Calibrated Plates · Dumbbells up to 60 kg',
    description:
      'Engineered for uninterrupted compound lifting. Multiple competition-grade squat cages, deadlift platforms, plate-loaded leverage machines, and a full dumbbell run inside climate-controlled Safari Mall.',
    specs: ['6 Power Racks', '0–60 kg Dumbbell Run', 'Plate-Loaded Iso Machines'],
    image: IMAGES.strength,
    featured: true,
  },
  {
    id: 'cardio',
    index: '02.',
    title: 'Dedicated Cardio & Conditioning Wing',
    subtitle: 'Commercial Treadmills · Stair Climbers · Rowers',
    description:
      'Zero waiting during evening rush hours. High-incline commercial treadmills, curved sprint runners, and elliptical stations backed by dedicated air filtration.',
    specs: ['Dedicated Treadmill Time Tiers', 'Heart-Rate Zone Consoles', 'Evening Peak Capacity'],
    image: IMAGES.cardio,
  },
  {
    id: 'coaching',
    index: '03.',
    title: 'Certified Personal Coaching Studio',
    subtitle: '1-on-1 Programming · Beginner Foundations · Biomechanics',
    description:
      'Every beginner starts with movement screening and structured form coaching so you build lean muscle safely from week one—never left guessing on machines.',
    specs: ['Custom Hypertrophy Splits', 'InBody Progress Tracking', 'Nutrition Guidance'],
    image: IMAGES.coaching,
  },
  {
    id: 'nutrition',
    index: '04.',
    title: 'Genuine Supplement & Shaker Bar',
    subtitle: 'Lab-Verified Imports · Post-Workout Shakes · Lifting Gear',
    description:
      '100% sealed, batch-verified proteins, creatine monohydrate, and pre-workouts stocked right at our Safari Villas reception—with instant 10% member discounts on annual passes.',
    specs: ['Batch-Verified Authenticity', '10% Off for Annual Members', 'Chilled Protein Shakes'],
    image: IMAGES.supplements,
    featured: true,
  },
];

export type PlanCategory = 'monthly' | 'annual' | 'special';

export interface MembershipPlan {
  id: string;
  category: PlanCategory;
  name: string;
  tagline: string;
  pricePkr: number;
  billingCycle: string;
  equivalentMonthly?: string;
  highlight?: string;
  cardioAllocation: string;
  features: string[];
}

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'standard-strength',
    category: 'monthly',
    name: 'Standard Strength',
    tagline: 'Full free-weight floor and machine access with 20-minute cardio warm-up.',
    pricePkr: 4500,
    billingCycle: 'per month',
    cardioAllocation: '20 min treadmill / cardio daily',
    features: [
      'Same rate online & at Safari Mall reception',
      'Full Olympic strength & dumbbell floor access',
      '20-minute daily treadmill & cardio allocation',
      'Locker room & wheelchair-accessible entry',
      'Zero long-term lock-in contracts',
    ],
  },
  {
    id: 'prime-cardio-strength',
    category: 'monthly',
    name: 'Safari Full Access',
    tagline: 'Extended cardio wing allocation, complimentary towel service, and assessment.',
    pricePkr: 6500,
    billingCycle: 'per month',
    highlight: 'Most Popular',
    cardioAllocation: '45 min dedicated cardio + full strength',
    features: [
      'All Standard Strength equipment & turf zones',
      '45-minute priority cardio & stair-climber access',
      'Complimentary fresh towel service every visit',
      'Monthly trainer check-in & body scan',
      '5% member savings at the supplement bar',
    ],
  },
  {
    id: 'executive-60',
    category: 'monthly',
    name: 'Endurance & Conditioning',
    tagline: 'Unrestricted 60-minute cardio sessions paired with full strength training.',
    pricePkr: 7500,
    billingCycle: 'per month',
    cardioAllocation: '60 min cardio + priority peak access',
    features: [
      '60-minute extended treadmill & conditioning access',
      '2 complimentary guest passes every month',
      'Complimentary towel & chilled hydration refill',
      'Flexible freeze option for travel days',
    ],
  },
  {
    id: 'safari-12-month',
    category: 'annual',
    name: 'Safari 12-Month Pass',
    tagline: 'Our flagship annual membership with two bonus months built into the rate.',
    pricePkr: 36000,
    billingCycle: 'per year',
    equivalentMonthly: 'PKR 3,000 / mo effective',
    highlight: 'Best Value',
    cardioAllocation: 'Unlimited strength + 45 min cardio daily',
    features: [
      '12 full months of access (save PKR 42,000 vs monthly)',
      '10% flat discount on all genuine supplements & gear',
      '2 complimentary 1-on-1 personal training sessions',
      'Priority booking for evening 6 PM – 10 PM slots',
      'Discounted 1-on-1 personal training add-on packs',
    ],
  },
  {
    id: 'safari-6-month',
    category: 'annual',
    name: 'Safari 6-Month Commitment',
    tagline: 'Half-year transformation pass locked at our lowest semi-annual rate.',
    pricePkr: 24000,
    billingCycle: 'per 6 months',
    equivalentMonthly: 'PKR 4,000 / mo effective',
    cardioAllocation: 'Full strength + 45 min cardio daily',
    features: [
      '6 uninterrupted months with zero price hikes',
      '1 complimentary trainer orientation & split plan',
      '5% member discount on supplements & accessories',
      'Complimentary towel service included',
    ],
  },
  {
    id: 'beginner-foundation',
    category: 'special',
    name: 'Beginner Foundation Track',
    tagline: 'First month gym access bundled with 8 guided personal trainer sessions.',
    pricePkr: 9500,
    billingCycle: 'first month',
    highlight: 'Guided Start',
    cardioAllocation: '30 min cardio + 8 coached sessions',
    features: [
      '8 dedicated 1-on-1 sessions covering squat, hinge & press',
      'Custom beginner workout split & form correction',
      'Full month gym & cardio access till 10:30 PM',
      'Practical Pakistani home-diet macro guide',
    ],
  },
  {
    id: 'day-pass',
    category: 'special',
    name: 'Single Day Pass',
    tagline: 'Drop in for a full session while visiting Safari Villas or testing the floor.',
    pricePkr: 800,
    billingCycle: 'per visit',
    cardioAllocation: '30 min cardio + full gym floor',
    features: [
      'Instant WhatsApp pass confirmation',
      'Credited toward any monthly or annual plan if upgraded same day',
      'Full access to free weights, racks & locker room',
    ],
  },
];

export interface CoachingTrack {
  id: string;
  title: string;
  coachName: string;
  credentials: string;
  focus: string;
  outcomeMetric: string;
  outcomeContext: string;
  memberQuote: string;
  memberName: string;
  memberRole: string;
}

export const COACHING_TRACKS: CoachingTrack[] = [
  {
    id: 'hypertrophy',
    title: 'Strength & Lean Hypertrophy',
    coachName: 'Coach Hamza Tariq',
    credentials: 'Certified Strength Specialist · 9 Years Coaching',
    focus: 'Progressive barbell overload, posture repair, and structured 4-day or 5-day splits.',
    outcomeMetric: '+45 kg Compound Squat Gain in 14 Weeks',
    outcomeContext: 'Structured 4-day progressive overload with weekly form audits',
    memberQuote:
      'I trained aimlessly for two years before joining Safari Gym. Within 14 weeks of Hamza’s split, my squat climbed 45 kg and my lower-back stiffness vanished.',
    memberName: 'Usman Farooq',
    memberRole: 'Software Architect · Safari Villas Phase II',
  },
  {
    id: 'fat-loss',
    title: 'Metabolic Conditioning & Fat Loss',
    coachName: 'Coach Bilal Mehmood',
    credentials: 'NASM Performance Coach · Nutrition Planner',
    focus: 'Sustainable calorie-deficit coaching built around real Pakistani meals and heart-rate conditioning.',
    outcomeMetric: '-14 kg Body Fat in 16 Weeks',
    outcomeContext: '3 coached conditioning sessions weekly + desi meal macro adjustments',
    memberQuote:
      'No crash diets. Bilal adjusted my everyday ghar ka khana portions and scheduled 7:30 PM sessions after work. Down 14 kg without losing strength.',
    memberName: 'Saad Bin Khalid',
    memberRole: 'Civil Engineer · Bahria / Rawalpindi',
  },
  {
    id: 'beginner',
    title: 'Beginner Foundations & Mobility',
    coachName: 'Coach Ayesha Siddiqui',
    credentials: 'Movement & Corrective Exercise Coach',
    focus: 'Confidence-first gym onboarding covering machine setup, core bracing, and joint mobility.',
    outcomeMetric: '100% Pain-Free Lift Technique in 30 Days',
    outcomeContext: '8-session beginner foundation program with mobility warm-ups',
    memberQuote:
      'Walking into a basement gym felt intimidating until my first session with Ayesha. She taught me every rack and cable safely in under a month.',
    memberName: 'Maham Raza',
    memberRole: 'Dental Surgeon · Safari Villas, Rawalpindi',
  },
];

export type SupplementCategory = 'All' | 'Protein' | 'Pre-Workout' | 'Creatine & Gear';

export interface SupplementItem {
  id: string;
  name: string;
  brand: string;
  category: Exclude<SupplementCategory, 'All'>;
  size: string;
  pricePkr: number;
  memberPricePkr: number;
  summary: string;
  inStock: boolean;
}

export const SUPPLEMENTS: SupplementItem[] = [
  {
    id: 'iso-whey',
    name: 'Hydrolyzed Whey Isolate',
    brand: 'Lab-Verified Import',
    category: 'Protein',
    size: '2.27 kg · 71 Servings',
    pricePkr: 24500,
    memberPricePkr: 22050,
    summary: '27g pure fast-absorbing protein per scoop with zero added sugar.',
    inStock: true,
  },
  {
    id: 'gold-whey',
    name: '100% Whey Blend',
    brand: 'Batch Sealed Stock',
    category: 'Protein',
    size: '2.27 kg · 74 Servings',
    pricePkr: 19800,
    memberPricePkr: 17820,
    summary: 'Everyday recovery protein stocked fresh at Safari Mall reception.',
    inStock: true,
  },
  {
    id: 'igniter-pre',
    name: 'Citrulline Performance Pre-Workout',
    brand: 'Clinical Dose Formula',
    category: 'Pre-Workout',
    size: '300g · 30 Servings',
    pricePkr: 7800,
    memberPricePkr: 7020,
    summary: '6g L-Citrulline + 200mg clean caffeine for focused evening sessions.',
    inStock: true,
  },
  {
    id: 'creapure',
    name: 'Micronized Creatine Monohydrate',
    brand: 'Unflavored Pure Grade',
    category: 'Creatine & Gear',
    size: '300g · 60 Servings',
    pricePkr: 5600,
    memberPricePkr: 5040,
    summary: '5g pure micronized creatine per scoop for strength output and recovery.',
    inStock: true,
  },
  {
    id: 'steel-shaker',
    name: 'Safari Matte Steel Shaker + Straps',
    brand: 'Club Edition Kit',
    category: 'Creatine & Gear',
    size: '750 ml + Padded Cotton Straps',
    pricePkr: 3400,
    memberPricePkr: 3060,
    summary: 'Double-wall insulated steel shaker paired with heavy-duty lifting straps.',
    inStock: true,
  },
  {
    id: 'mass-clean',
    name: 'Clean Calorie Mass Gainer',
    brand: 'Oat & Whey Matrix',
    category: 'Protein',
    size: '2.72 kg · 16 Full Servings',
    pricePkr: 15500,
    memberPricePkr: 13950,
    summary: 'Complex carb + 50g protein blend for hardgainers without bloating.',
    inStock: true,
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLUB_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function formatPkr(amount: number): string {
  return `PKR ${amount.toLocaleString('en-PK')}`;
}
