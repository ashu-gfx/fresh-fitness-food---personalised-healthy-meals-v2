export interface Testimonial {
  id: string;
  name: string;
  ageRole: string;
  category:
    | 'Weight Loss'
    | 'Muscle Gain'
    | 'Performance'
    | 'Maintain & Energise'
    | 'Healthy Lifestyle'
    | 'Special Diets';
  metricBadge: string;
  durationBadge: string;
  quote: string;
  beforeImg: string;
  afterImg: string;
}

export interface MealItem {
  id: string;
  title: string;
  cuisine: 'Indian' | 'Arabic' | 'Italian' | 'Mediterranean' | 'Mexican' | 'British Modern';
  goal: 'Weight Loss' | 'Muscle Gain' | 'Performance' | 'Healthy Lifestyle';
  badge: string;
  dietaryTags: string;
  calories: string;
  allergens: string;
  mealType: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
  protein: number;
  fat: number;
  carbs: number;
  image: string;
  description: string;
}

export interface PlanTier {
  id: 'select' | 'bespoke' | 'macro';
  name: string;
  subtitle: string;
  pricePerDay: number;
  featured?: boolean;
  ctaLabel: string;
  features: { label: string; included: boolean }[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const ASSETS = {
  heroMeal: 'https://cdn.stocksnap.io/img-thumbs/960w/Z0133GNPXT.jpg',
  howItWorksRight: 'https://cdn.stocksnap.io/img-thumbs/960w/LPL5U4N1TJ.jpg',
  howItWorksNoodle: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Chinese_vegetable_stir_fry_noodles.jpg/960px-Chinese_vegetable_stir_fry_noodles.jpg',
  whyChooseUsMeal: 'https://cdn.stocksnap.io/img-thumbs/960w/MLXGZMYW3B.jpg',
  athleteSprinter: 'https://cdn.stocksnap.io/img-thumbs/960w/EE8A129965.jpg',
  shrugWoman: 'https://cdn.stocksnap.io/img-thumbs/960w/3WMJWQPS9L.jpg',
  b2bBaristas: 'https://cdn.stocksnap.io/img-thumbs/960w/ZCW5B7GXFY.jpg',
  instaDeadlift: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Fit_young_man_doing_deadlift_exercise_in_gym.jpg/960px-Fit_young_man_doing_deadlift_exercise_in_gym.jpg',
  instaBowl: 'https://cdn.stocksnap.io/img-thumbs/960w/WHVVP2NIA0.jpg',
  instaRunner: 'https://cdn.stocksnap.io/img-thumbs/960w/0EEC17A076.jpg',
  readyBannerBg: 'https://cdn.stocksnap.io/img-thumbs/960w/0SKW4T9BAC.jpg',
  founderPortrait: 'https://cdn.stocksnap.io/img-thumbs/960w/FPQIEQBMPA.jpg',
  avatar1: 'https://cdn.stocksnap.io/img-thumbs/960w/W6GFOSFAXA.jpg',
  avatar2: 'https://cdn.stocksnap.io/img-thumbs/960w/FRDOUEB81I.jpg',
  avatar3: 'https://cdn.stocksnap.io/img-thumbs/960w/8ENK7P4YSJ.jpg',
};

export const STORY_CATEGORIES = [
  'All reviews',
  'Weight Loss',
  'Muscle Gain',
  'Performance',
  'Maintain & Energise',
  'Healthy Lifestyle',
  'Special Diets',
] as const;

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'sophie',
    name: 'SOPHIE',
    ageRole: '38 years, HR Specialist',
    category: 'Weight Loss',
    metricBadge: '-9.5 kg',
    durationBadge: '8 weeks',
    quote:
      '"I dropped 9.5 kg and finally saw my waist again — all within 8 weeks! The healthy meals were not only delicious, but also perfectly portioned and easy to stick to. I didn\'t have to think about food, just enjoy the journey."',
    beforeImg: 'https://cdn.stocksnap.io/img-thumbs/960w/W6GFOSFAXA.jpg',
    afterImg: 'https://cdn.stocksnap.io/img-thumbs/960w/ZFIQC5CZRP.jpg',
  },
  {
    id: 'luci',
    name: 'LUCI',
    ageRole: '29 years, Photographer',
    category: 'Weight Loss',
    metricBadge: '-8 kg',
    durationBadge: '6 weeks',
    quote:
      '"I lost 8 kg and completely flattened my stomach in just 6 weeks. The meals gave me energy, kept me full, and I never felt like I was dieting. It honestly changed how I eat and feel about food."',
    beforeImg: 'https://cdn.stocksnap.io/img-thumbs/960w/FRDOUEB81I.jpg',
    afterImg: 'https://cdn.stocksnap.io/img-thumbs/960w/EE8A129965.jpg',
  },
  {
    id: 'anna',
    name: 'ANNA',
    ageRole: '34 years, Manager',
    category: 'Weight Loss',
    metricBadge: '-7.8 kg',
    durationBadge: '7 weeks',
    quote:
      '"I lost 7.8 kg and felt more confident in my clothes after just 7 weeks! The meals were incredibly tasty and made healthy eating effortless. No counting calories or stressing — finally found a routine I could stick to and feel free!"',
    beforeImg: 'https://cdn.stocksnap.io/img-thumbs/960w/8ENK7P4YSJ.jpg',
    afterImg: 'https://cdn.stocksnap.io/img-thumbs/960w/0EEC17A076.jpg',
  },
  {
    id: 'marcus',
    name: 'MARCUS',
    ageRole: '31 years, Personal Trainer',
    category: 'Muscle Gain',
    metricBadge: '+4.2 kg lean',
    durationBadge: '10 weeks',
    quote:
      '"Hitting 195g of clean protein daily used to take two hours of Sunday prep. Now every macro is dialled to the gram and my strength numbers have climbed consistently every week."',
    beforeImg: 'https://cdn.stocksnap.io/img-thumbs/960w/3H89EH3WIJ.jpg',
    afterImg: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Fit_young_man_doing_deadlift_exercise_in_gym.jpg/960px-Fit_young_man_doing_deadlift_exercise_in_gym.jpg',
  },
  {
    id: 'dina',
    name: 'ELENA',
    ageRole: '27 years, Marathoner',
    category: 'Performance',
    metricBadge: '-11m PB',
    durationBadge: '12 weeks',
    quote:
      '"Periodised carb loading on long-run days and lighter recovery bowls on rest days took 11 minutes off my half-marathon PB with zero afternoon energy crashes."',
    beforeImg: 'https://cdn.stocksnap.io/img-thumbs/960w/0EEC17A076.jpg',
    afterImg: 'https://cdn.stocksnap.io/img-thumbs/960w/EE8A129965.jpg',
  },
  {
    id: 'claire',
    name: 'CLAIRE',
    ageRole: '41 years, Architect',
    category: 'Maintain & Energise',
    metricBadge: '6 hrs saved/wk',
    durationBadge: '6 months',
    quote:
      '"Between studio deadlines and school runs, having fresh chef-cooked meals at my doorstep by 6am changed our entire week. Zero decision fatigue and steady energy."',
    beforeImg: 'https://cdn.stocksnap.io/img-thumbs/960w/FPQIEQBMPA.jpg',
    afterImg: 'https://cdn.stocksnap.io/img-thumbs/960w/W6GFOSFAXA.jpg',
  },
  {
    id: 'maya',
    name: 'MAYA',
    ageRole: '33 years, Nutrition Coach',
    category: 'Special Diets',
    metricBadge: '100% Dairy-Free',
    durationBadge: '4 months',
    quote:
      '"Finding high-protein meals that respect strict dairy and gluten exclusions without tasting repetitive felt impossible until Bespoke. Every dish tastes restaurant-grade."',
    beforeImg: 'https://cdn.stocksnap.io/img-thumbs/960w/ZFIQC5CZRP.jpg',
    afterImg: 'https://cdn.stocksnap.io/img-thumbs/960w/FRDOUEB81I.jpg',
  },
];

export const PRESS_LOGOS = [
  { name: 'VOGUE', style: 'font-serif tracking-[0.18em] text-xl font-bold' },
  { name: "Women'sHealth", style: 'font-display tracking-tight text-xl font-extrabold' },
  { name: 'GQ', style: 'font-serif tracking-tighter text-2xl font-black' },
  { name: 'GLAMOUR', style: 'font-display tracking-[0.14em] text-xl font-bold' },
  { name: 'BUSINESS INSIDER', style: 'font-sans tracking-wider text-xs font-bold leading-tight uppercase max-w-[82px] text-center' },
  { name: 'GOOD HOUSEKEEPING', style: 'font-serif tracking-wide text-xs font-semibold uppercase max-w-[96px] text-center' },
  { name: 'BAZAAR', style: 'font-serif tracking-[0.22em] text-lg font-bold' },
  { name: 'marie claire', style: 'font-serif lowercase tracking-tight text-lg italic font-semibold' },
  { name: 'STYLIST', style: 'font-sans tracking-[0.2em] text-sm font-bold' },
];

export const PLAN_TIERS: PlanTier[] = [
  {
    id: 'select',
    name: 'SELECT',
    subtitle: '100+ meals, flexible menu',
    pricePerDay: 19,
    featured: false,
    ctaLabel: 'Try Select',
    features: [
      { label: 'Personalised plan', included: true },
      { label: 'Ingredient exclusions', included: false },
      { label: 'Choose your meals', included: true },
      { label: 'Customise meals', included: true },
      { label: 'Daily delivery', included: true },
      { label: 'Satisfaction guarantee', included: true },
    ],
  },
  {
    id: 'bespoke',
    name: 'BESPOKE',
    subtitle: 'Based on your goals & lifestyle',
    pricePerDay: 29,
    featured: true,
    ctaLabel: 'Try Bespoke',
    features: [
      { label: 'Personalised plan', included: true },
      { label: 'Ingredient exclusions', included: true },
      { label: 'Choose your meals', included: true },
      { label: 'Customise meals', included: true },
      { label: 'Daily delivery', included: true },
      { label: 'Satisfaction guarantee', included: true },
    ],
  },
  {
    id: 'macro',
    name: 'MACRO',
    subtitle: 'Macro-accurate meals',
    pricePerDay: 24,
    featured: false,
    ctaLabel: 'Try Macro',
    features: [
      { label: 'Personalised plan', included: true },
      { label: 'Ingredient exclusions', included: false },
      { label: 'Choose your meals', included: true },
      { label: 'Customise meals', included: true },
      { label: 'Daily delivery', included: true },
      { label: 'Satisfaction guarantee', included: true },
    ],
  },
];

export const DIFFERENTIATORS = [
  {
    id: 'results',
    side: 'left' as const,
    title: 'RESULTS',
    description: '94.7% of clients reach their goals',
    icon: 'award',
  },
  {
    id: 'energy',
    side: 'left' as const,
    title: 'MORE ENERGY',
    description: 'Improved focus, fewer cravings, and sustained performance',
    icon: 'zap',
  },
  {
    id: 'personalisation',
    side: 'left' as const,
    title: 'PERSONALISATION',
    description: 'Your plan is built using your data, goals, and lifestyle with LAVO+',
    icon: 'user',
  },
  {
    id: 'accuracy',
    side: 'right' as const,
    title: 'ACCURACY',
    description: 'Exact macros and clean ingredients in every meal',
    icon: 'check',
  },
  {
    id: 'time',
    side: 'right' as const,
    title: 'TIME-SAVER',
    description: 'No shopping, cooking, or calorie counting — we do it all for you',
    icon: 'clock',
  },
  {
    id: 'flexibility',
    side: 'right' as const,
    title: 'FLEXIBILITY',
    description: 'Choose delivery days, pause anytime — no penalties',
    icon: 'sliders',
  },
];

export const CUISINE_TABS = [
  'All meals',
  'Indian',
  'Arabic',
  'Italian',
  'Mediterranean',
  'Mexican',
  'British Modern',
] as const;

export const MEALS: MealItem[] = [
  {
    id: 'salmon-asparagus',
    title: 'GRILLED SALMON & ASPARAGUS',
    cuisine: 'Mediterranean',
    goal: 'Weight Loss',
    badge: 'Pescatarian',
    dietaryTags: 'High Omega-3 · Gluten-Free',
    calories: '450 kcal / 1880 kJ',
    allergens: 'Fish',
    mealType: 'Breakfast',
    protein: 36,
    fat: 20,
    carbs: 28,
    image: 'https://www.themealdb.com/images/media/meals/xxyupu1468262513.jpg',
    description:
      'Wild-caught Scottish salmon fillet seared with lemon zest, charred tenderstem asparagus spears, and herb-infused brown rice.',
  },
  {
    id: 'chicken-teriyaki',
    title: 'CHICKEN TERIYAKI WITH BROWN RICE',
    cuisine: 'Mediterranean',
    goal: 'Muscle Gain',
    badge: 'Dairy-Free',
    dietaryTags: 'Dairy-Free · High Protein',
    calories: '500 kcal / 2090 kJ',
    allergens: 'Soy, Sesame',
    mealType: 'Lunch',
    protein: 40,
    fat: 14,
    carbs: 42,
    image: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
    description:
      'Free-range chicken breast glazed in house low-sugar ginger tamari reduction over steamed wholegrain rice and edamame.',
  },
  {
    id: 'soba-stir-fry',
    title: 'SOBA NOODLE VEGGIE STIR-FRY',
    cuisine: 'Mediterranean',
    goal: 'Healthy Lifestyle',
    badge: 'Vegetarian',
    dietaryTags: 'Vegetarian · Plant Forward',
    calories: '480 kcal / 2010 kJ',
    allergens: 'Soy, Wheat, Sesame',
    mealType: 'Dinner',
    protein: 22,
    fat: 14,
    carbs: 62,
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Chinese_vegetable_stir_fry_noodles.jpg/960px-Chinese_vegetable_stir_fry_noodles.jpg',
    description:
      'Buckwheat soba noodles tossed with crisp pak choi, shiitake mushrooms, red peppers, and toasted sesame chili oil.',
  },
  {
    id: 'apple-pie-oats',
    title: 'APPLE PIE & SLICED APPLES',
    cuisine: 'Mediterranean',
    goal: 'Performance',
    badge: 'Vegetarian',
    dietaryTags: 'Vegetarian · Slow Release',
    calories: '420 kcal / 1760 kJ',
    allergens: 'Gluten, Dairy',
    mealType: 'Snack',
    protein: 18,
    fat: 14,
    carbs: 48,
    image: 'https://www.themealdb.com/images/media/meals/stnxzp1784835840.jpg',
    description:
      'Warm spiced Bramley apple compote layered over vanilla whey overnight oats with crisp honeycrisp apple slices.',
  },
  {
    id: 'indian-curry-chicken',
    title: 'SPICED TURMERIC CHICKEN HANDI',
    cuisine: 'Indian',
    goal: 'Muscle Gain',
    badge: 'Gluten-Free',
    dietaryTags: 'Gluten-Free · High Protein',
    calories: '515 kcal / 2150 kJ',
    allergens: 'Mustard',
    mealType: 'Dinner',
    protein: 44,
    fat: 15,
    carbs: 48,
    image: 'https://www.themealdb.com/images/media/meals/sstssx1487349585.jpg',
    description:
      'Slow-simmered roasted cumin chicken breast with baby spinach, fragrant basmati pilaf, and toasted coriander.',
  },
  {
    id: 'mexican-fish-tacos',
    title: 'CAJUN SPICED BAJA FISH BOWL',
    cuisine: 'Mexican',
    goal: 'Weight Loss',
    badge: 'Dairy-Free',
    dietaryTags: 'Dairy-Free · Light Macro',
    calories: '410 kcal / 1715 kJ',
    allergens: 'Fish',
    mealType: 'Lunch',
    protein: 34,
    fat: 11,
    carbs: 39,
    image: 'https://www.themealdb.com/images/media/meals/uvuyxu1503067369.jpg',
    description:
      'Blackened white fish with charred sweetcorn salsa, pickled red cabbage slaw, lime crema, and black beans.',
  },
  {
    id: 'arabic-harissa-bowl',
    title: 'ZAATAR ROASTED CHICKEN & TABBOULEH',
    cuisine: 'Arabic',
    goal: 'Performance',
    badge: 'Dairy-Free',
    dietaryTags: 'Dairy-Free · Balanced',
    calories: '495 kcal / 2070 kJ',
    allergens: 'Sesame',
    mealType: 'Lunch',
    protein: 41,
    fat: 16,
    carbs: 44,
    image: 'https://www.themealdb.com/images/media/meals/bqx8mc1782684286.jpg',
    description:
      'Sumac and zaatar-crusted chicken thigh with pomegranate quinoa tabbouleh, roasted aubergine, and tahini drizzle.',
  },
  {
    id: 'italian-pesto-salmon',
    title: 'HERB PESTO SALMON & COURGETTI',
    cuisine: 'Italian',
    goal: 'Weight Loss',
    badge: 'Gluten-Free',
    dietaryTags: 'Gluten-Free · Low Carb',
    calories: '435 kcal / 1820 kJ',
    allergens: 'Fish, Pine Nuts',
    mealType: 'Dinner',
    protein: 35,
    fat: 22,
    carbs: 19,
    image: 'https://www.themealdb.com/images/media/meals/ikizdm1763760862.jpg',
    description:
      'Oven-baked salmon fillet finished with fresh basil pesto, roasted cherry tomatoes, and garlicky courgette ribbons.',
  },
  {
    id: 'british-roast-chicken',
    title: 'HERB CHICKEN & SWEET POTATO MASH',
    cuisine: 'British Modern',
    goal: 'Healthy Lifestyle',
    badge: 'High Protein',
    dietaryTags: 'Gluten-Free · Dairy-Free',
    calories: '470 kcal / 1966 kJ',
    allergens: 'None',
    mealType: 'Dinner',
    protein: 43,
    fat: 12,
    carbs: 45,
    image: 'https://cdn.stocksnap.io/img-thumbs/960w/MLXGZMYW3B.jpg',
    description:
      'Thyme-roasted British chicken breast with whipped sweet potato, buttered greens, and rich rosemary jus.',
  },
];

export const PARTNER_LOGOS = [
  'Regus',
  'PRET A MANGER',
  'WORK•LIFE',
  'COSTA',
  'GYMSHARK',
  'GREGGS',
  'TACO BELL',
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'HOW DO I GET STARTED?',
    answer:
      "It's easy! Take our quick 5-minute quiz to tell us about your goals, biometrics, and preferences. Our LAVO+ algorithm and nutritionists build your personalised menu and deliver fresh meals to your door within 24 hours.",
  },
  {
    id: 'faq-2',
    question: "WHAT IF I DON'T LIKE IT?",
    answer:
      'Every plan comes with our 100% Satisfaction Guarantee. Swap any dish from 100+ chef-crafted meals ahead of delivery, or pause and cancel anytime with zero penalty fees.',
  },
  {
    id: 'faq-3',
    question: 'WHEN DO I GET MY DELIVERY?',
    answer:
      'We cook overnight and deliver chilled directly to your doorstep or concierge in eco-insulated boxes between 11pm and 6am, ready for breakfast, lunch, and dinner.',
  },
  {
    id: 'faq-4',
    question: "WHAT'S INCLUDED IN MY PLAN?",
    answer:
      'You choose 2 to 5 meals per day plus snacks and cold-pressed smoothies. Every container includes exact calorie and macro breakdowns calibrated to your target.',
  },
  {
    id: 'faq-5',
    question: 'WHAT IF I HAVE DIETARY RESTRICTIONS?',
    answer:
      'Our Bespoke plan supports full ingredient exclusions — including dairy-free, gluten-free, pescatarian, vegetarian, halal-friendly, nut-free, and custom dislikes.',
  },
  {
    id: 'faq-6',
    question: 'CAN I PAUSE OR CANCEL ANYTIME?',
    answer:
      'Yes! You have complete control inside your account dashboard. Pause individual days for holidays or dinner plans, adjust macros, or cancel anytime with 48 hours notice.',
  },
];

export const INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    handle: 'mossy.lane',
    image: ASSETS.instaDeadlift,
    caption: 'Heavy pull morning fuelled by 180g precision macros.',
  },
  {
    id: 'ig-2',
    handle: 'freshfitnessfood',
    image: ASSETS.instaBowl,
    caption: 'Seared wild salmon, steamed greens & lemon herb quinoa.',
  },
  {
    id: 'ig-3',
    handle: 'dinaashersmith',
    image: ASSETS.instaRunner,
    caption: 'Track session done — chilled recovery box waiting at home.',
  },
];
