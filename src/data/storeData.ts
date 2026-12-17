import { Product, PromoCode, Currency } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'signature-100g',
    name: 'Antimicrobial Cocoa-Shea Balm',
    subtitle: 'Signature Daily Jar',
    size: '100g',
    category: 'balms',
    priceNGN: 3200,
    priceUSD: 4.5,
    badge: 'Most Popular',
    shortDescription:
      'Our flagship locally sourced balm formulated for lasting moisture, soothing comfort, and daily Harmattan skin protection.',
    fullDescription:
      'Crafted through student-led research, the 100g Signature Jar blends unrefined shea butter, raw cocoa butter, cold-pressed coconut oil, and honey extract into a breathable protective balm. Designed to calm dry patches, mild rashes, and weather-stressed skin across all age groups.',
    image: '/images/hero-balm.jpg',
    imagePosition: 'object-center',
    keyBenefits: [
      'Deep, breathable moisture lock during dry Harmattan winds',
      'Gentle soothing support for dry skin and minor rashes',
      'Formulated with natural ingredients investigated for antimicrobial activity',
      'Suitable for everyday use across children, students, and adults',
    ],
    howToUse:
      'Warm a pea-sized amount between clean fingertips and massage gently onto clean, slightly damp skin — focusing on dry elbows, hands, shins, or irritated patches morning and night.',
    ingredients: [
      'Unrefined Shea Butter (Butyrospermum parkii)',
      'Raw Cocoa Butter (Theobroma cacao)',
      'Cold-Pressed Coconut Oil (Cocos nucifera)',
      'Natural Honey Extract (Mel)',
    ],
    inStock: true,
  },
  {
    id: 'pocket-50g',
    name: 'DermaCare Pocket Tin',
    subtitle: 'Everyday Campus & Travel Balm',
    size: '50g',
    category: 'balms',
    priceNGN: 1800,
    priceUSD: 2.5,
    badge: 'Student Pick',
    shortDescription:
      'Compact, spill-free 50g tin built for backpacks, desks, and quick hydration throughout dry Harmattan afternoons.',
    fullDescription:
      'The exact same student-researched Cocoa-Shea formula in a lightweight, purse- and pocket-friendly tin. Ideal for students, commuters, and targeted relief for dry knuckles, cuticles, and minor skin irritation on the go.',
    image: '/images/collection-jars.jpg',
    imagePosition: 'object-bottom',
    keyBenefits: [
      'Accessible student-friendly pricing without compromising quality',
      'Compact aluminum tin for effortless daily reapplication',
      'Fast-melting natural emollient blend with zero synthetic fragrance',
    ],
    howToUse:
      'Apply thinly whenever skin feels tight, dry, or exposed to dusty Harmattan air. Safe for hands, feet, elbows, and dry skin patches.',
    ingredients: [
      'Unrefined Shea Butter',
      'Raw Cocoa Butter',
      'Cold-Pressed Coconut Oil',
      'Natural Honey Extract',
    ],
    inStock: true,
  },
  {
    id: 'family-250g',
    name: 'Family Protection Tub',
    subtitle: 'Household Value Size',
    size: '250g',
    category: 'balms',
    priceNGN: 6500,
    priceUSD: 9.0,
    compareAtNGN: 7500,
    compareAtUSD: 10.5,
    badge: 'Best Value',
    shortDescription:
      'Generous 250g household jar crafted to protect the whole family through harsh, dry weather conditions.',
    fullDescription:
      'Created to bridge affordability and effective everyday skincare for households. One 250g tub keeps dry skin nourished and protected for weeks, delivering rich cocoa and shea lipids for everyone from young children to older adults.',
    image: '/images/collection-jars.jpg',
    imagePosition: 'object-left',
    keyBenefits: [
      'Lowest cost per gram for families and shared households',
      'All-season moisture barrier, especially vital during Harmattan',
      'Locally sourced, gentle botanical formulation for diverse skin types',
    ],
    howToUse:
      'Scoop a small amount with clean, dry hands after bathing while skin is still lightly damp to seal in hydration all day.',
    ingredients: [
      'Unrefined Shea Butter',
      'Raw Cocoa Butter',
      'Cold-Pressed Coconut Oil',
      'Natural Honey Extract',
    ],
    inStock: true,
  },
  {
    id: 'harmattan-bundle',
    name: 'Harmattan Care Duo',
    subtitle: '100g Jar + 50g Tin + 15g Free Sample',
    size: '165g Total',
    category: 'bundles',
    priceNGN: 4250,
    priceUSD: 6.0,
    compareAtNGN: 5500,
    compareAtUSD: 7.75,
    badge: 'Save 22%',
    shortDescription:
      'Complete home-and-away dry-season protection, plus a complimentary 15g sachet to share with a friend.',
    fullDescription:
      'Keep the 100g Signature Jar on your bedside table, carry the 50g Pocket Tin everywhere you go, and introduce a friend or family member to DermaCare with the included 15g sample.',
    image: '/images/collection-jars.jpg',
    imagePosition: 'object-center',
    keyBenefits: [
      'Includes 100g Signature Jar + 50g Pocket Tin + 15g Sample',
      'Built for seamless morning-to-evening Harmattan protection',
      'Great starter kit for sharing with classmates or relatives',
    ],
    howToUse:
      'Use the 100g jar after morning and night showers; keep the 50g tin in your bag for midday dry-skin touch-ups.',
    ingredients: [
      'Unrefined Shea Butter',
      'Raw Cocoa Butter',
      'Cold-Pressed Coconut Oil',
      'Natural Honey Extract',
    ],
    inStock: true,
  },
  {
    id: 'discovery-sample',
    name: 'Starter Discovery Mini',
    subtitle: 'Try-Before-You-Commit Sample',
    size: '15g',
    category: 'samples',
    priceNGN: 500,
    priceUSD: 0.75,
    badge: 'Trial Size',
    shortDescription:
      'Experience the smooth cocoa-shea feel on your own skin first — or request a free campus sample below.',
    fullDescription:
      'Designed for first-time customers who want to test how gentle and nourishing DermaCare feels on sensitive, rash-prone, or dry skin before purchasing a full jar. Note: students and campus communities can also request a complimentary free sample in our Community Hub.',
    image: '/images/ingredients-flatlay.jpg',
    imagePosition: 'object-center',
    keyBenefits: [
      '3 to 5 days of targeted skin testing',
      'Ideal for patch-testing on sensitive or rash-prone areas',
      'Eligible for our Free Sample awareness campaign',
    ],
    howToUse:
      'Perform a small patch test on the inner forearm, then apply daily to dry or weather-chapped spots.',
    ingredients: [
      'Unrefined Shea Butter',
      'Raw Cocoa Butter',
      'Cold-Pressed Coconut Oil',
      'Natural Honey Extract',
    ],
    inStock: true,
  },
];

export const PROMO_CODES: PromoCode[] = [
  { code: 'DERMA15', discountPercent: 15, label: 'Referral Discount (15% Off)' },
  { code: 'MEDTEENS15', discountPercent: 15, label: 'Medteens Referral (15% Off)' },
  { code: 'STUDENT10', discountPercent: 10, label: 'Student Community (10% Off)' },
  { code: 'HARMATTAN', discountPercent: 10, label: 'Harmattan Care Offer (10% Off)' },
];

export const FREE_DELIVERY_THRESHOLD = {
  NGN: 6000,
  USD: 8.5,
};

export const DELIVERY_FEE = {
  NGN: 1000,
  USD: 1.5,
};

export const INGREDIENTS_DATA = [
  {
    name: 'Cocoa Butter',
    latin: 'Theobroma cacao',
    role: 'Deep Moisture Lock',
    origin: 'Locally sourced West African cocoa',
    description:
      'Rich in natural fatty acids and antioxidants that melt at skin temperature, creating a supple protective shield against dry, cracked Harmattan skin.',
  },
  {
    name: 'Shea Butter',
    latin: 'Butyrospermum parkii',
    role: 'Skin-Barrier Repair',
    origin: 'Unrefined local shea kernels',
    description:
      'Naturally rich in vitamins A and E and soothing unsaponifiables that calm rough patches, rashes, and wind-chapped skin without clogging pores.',
  },
  {
    name: 'Coconut Oil',
    latin: 'Cocos nucifera',
    role: 'Potential Antimicrobial Support',
    origin: 'Cold-pressed local coconut',
    description:
      'Contains naturally occurring lauric acid, selected for its smooth glide, moisture retention, and potential antimicrobial activity against surface microbes.',
  },
  {
    name: 'Honey Extract',
    latin: 'Mel extract',
    role: 'Humectant & Protective Care',
    origin: 'Natural local apiaries',
    description:
      'Draws light moisture into dry skin while contributing gentle, time-trusted soothing and potential antimicrobial properties under scientific evaluation.',
  },
];

export const SKIN_CONCERNS = [
  {
    id: 'harmattan',
    label: 'Harmattan Dryness',
    headline: 'A breathable barrier against harsh, dusty dry winds.',
    summary:
      'During the Harmattan season, low humidity strips skin of its natural oils within hours. Our cocoa-shea lipid blend locks in post-bath moisture without feeling heavy or sticky.',
    tip: 'Apply within 3 minutes after showering while skin is slightly damp, and carry the 50g Pocket Tin for hands and elbows.',
    suitability: 'Dry, flaky, or tight skin across all ages',
  },
  {
    id: 'rashes',
    label: 'Rashes & Irritation',
    headline: 'Gentle botanical comfort for stressed, reactive patches.',
    summary:
      'Everyday friction, dry air, and harsh soaps can leave skin red, itchy, or irritated. Unrefined shea butter and honey extract help cushion the skin barrier and soothe discomfort naturally.',
    tip: 'Gently cleanse the area with mild lukewarm water, pat dry, and press a thin layer of balm onto the affected skin twice daily.',
    suitability: 'Sensitive and everyday rash-prone areas',
  },
  {
    id: 'fungal',
    label: 'Superficial Fungal Concerns',
    headline: 'Formulated with nature-derived antimicrobial candidates.',
    summary:
      'Common superficial skin discomforts thrive when the skin barrier is compromised. We selected coconut oil and honey extract for their potential antimicrobial properties — and we are actively investigating efficacy through structured laboratory testing.',
    tip: 'Keep skin clean and dry before applying a thin layer. For persistent or severe infections, always consult a qualified healthcare professional.',
    suitability: 'Supportive daily barrier care (non-prescription)',
  },
  {
    id: 'everyday',
    label: 'All-Ages Daily Care',
    headline: 'Affordable, accessible protection made for everyone.',
    summary:
      'Quality skincare should never be out of reach. By sourcing local ingredients and leading development as students, we keep DermaCare honest, gentle, and priced for everyday households.',
    tip: 'Use morning and night as your single, dependable multipurpose balm for hands, heels, elbows, and body.',
    suitability: 'Children, students, adults, and elders',
  },
];

export const RESEARCH_STAGES = [
  {
    step: '01',
    title: 'Community Problem Discovery',
    status: 'Completed',
    description:
      'Students identified widespread, everyday skin concerns across diverse age groups — dry skin, rashes, and superficial fungal issues intensified by the harsh Harmattan season.',
  },
  {
    step: '02',
    title: 'Local Ingredient Selection',
    status: 'Completed',
    description:
      'Evaluated locally available botanicals — cocoa butter, shea butter, coconut oil, and honey extract — balancing skincare function with genuine affordability.',
  },
  {
    step: '03',
    title: 'Skin-Friendly Formulation',
    status: 'Completed',
    description:
      'Refined ratios to achieve a smooth, melt-on-contact balm with reliable moisture protection, pleasant natural cocoa-honey aroma, and stability in warm climates.',
  },
  {
    step: '04',
    title: 'Scientific Antimicrobial Evaluation',
    status: 'In Progress',
    description:
      'Investigating the balm’s potential antimicrobial effectiveness through appropriate laboratory testing so our claims stay grounded in real evidence.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What makes DermaCare different from regular body creams?',
    answer:
      'DermaCare is a concentrated, waterless balm crafted from four locally sourced natural ingredients — cocoa butter, shea butter, coconut oil, and honey extract. Because it contains no cheap fillers, a small amount creates a longer-lasting moisture barrier, especially during harsh Harmattan dryness.',
  },
  {
    question: 'Is DermaCare a medicated drug for fungal infections?',
    answer:
      'No. DermaCare is a natural, skin-friendly cosmetic balm formulated with ingredients selected for their moisturising, skin-protective, and potential antimicrobial properties, which our student team is scientifically investigating through appropriate testing. For severe or persistent medical skin conditions, please consult a dermatologist or doctor.',
  },
  {
    question: 'Who can use DermaCare Antimicrobial Cocoa-Shea Balm?',
    answer:
      'It is designed for people across different age groups and backgrounds — from students and busy adults to families seeking gentle, affordable daily care. As with any natural skincare product containing honey or botanical butters, we recommend a quick patch test if you have very sensitive skin.',
  },
  {
    question: 'How do referral discounts and free samples work?',
    answer:
      'You can apply referral code DERMA15 at checkout for 15% off your order, or STUDENT10 for 10% off. If you would like to test DermaCare first or join our student ambassador network, simply fill out the Free Sample or Ambassador tab in our Community Hub.',
  },
  {
    question: 'How do orders and delivery work?',
    answer:
      'Add your preferred jar size to your shopping bag and complete checkout with either doorstep delivery or free campus pickup. Orders above ₦6,000 ($8.50) qualify for complimentary delivery, and you can pay via bank transfer, card, or pay on delivery.',
  },
];

export function formatPrice(amount: number, currency: Currency): string {
  if (currency === 'NGN') {
    return `₦${Math.round(amount).toLocaleString('en-NG')}`;
  }
  return `$${amount.toFixed(2)}`;
}

export function getProductPrice(product: Product, currency: Currency): number {
  return currency === 'NGN' ? product.priceNGN : product.priceUSD;
}

export function getProductComparePrice(product: Product, currency: Currency): number | undefined {
  return currency === 'NGN' ? product.compareAtNGN : product.compareAtUSD;
}
