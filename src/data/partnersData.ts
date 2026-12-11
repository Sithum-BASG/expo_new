/**
 * Exposition Issue 22 - Partners & Partnership Legacy Data
 * 
 * All partner logos are centralized in `/resources/partners/`.
 */

export interface Partner {
  id: string;
  name: string;
  tier: string;
  category: string;
  image: string;
  fallbackImage: string;
  width: number;
  height: number;
  accentColor?: string;
  description?: string;
  bgMode?: 'light' | 'dark';
}

/**
 * ============================================================================
 * 1. OUR PARTNERS (Exposition Issue 22 Confirmed Partners)
 * ============================================================================
 * Confirmed partners for Exposition Issue 22.
 */
export const ISSUE_22_PARTNERS: Partner[] = [
  {
    id: 'issue22-dialog-finance',
    name: 'Dialog Finance',
    tier: 'Platinum Partner',
    category: 'Official Platinum Partner',
    image: '/resources/partners/dialog-finance.webp',
    fallbackImage: '/resources/partners/dialog-finance.png',
    width: 199,
    height: 146,
    accentColor: '#38bdf8',
    bgMode: 'light',
    description:
      'Official Platinum partner collaborating with Exposition Issue 22 to drive financial innovation, digital excellence, and university-industry engagement.',
  },
  {
    id: 'issue22-mega-mass',
    name: 'Mega Mass Computers',
    tier: 'Gold Partner',
    category: 'Official Gold Partner',
    image: '/resources/partners/mega-mass-computers.webp',
    fallbackImage: '/resources/partners/mega-mass-computers.jpg',
    width: 288,
    height: 288,
    accentColor: '#fbbf24',
    bgMode: 'light',
    description:
      'Official Gold partner collaborating with Exposition Issue 22 to drive technological leadership, academic brilliance, and student innovation.',
  },
  {
    id: 'issue22-directfn',
    name: 'DirectFN',
    tier: 'Gold Partner',
    category: 'Official Gold Partner',
    image: '/resources/partners/directfn.webp',
    fallbackImage: '/resources/partners/directfn.png',
    width: 228,
    height: 228,
    accentColor: '#fbbf24',
    bgMode: 'light',
    description:
      'Official Gold partner collaborating with Exposition Issue 22 to advance financial technology innovation, digital trading systems, and undergraduate engineering brilliance.',
  },
  {
    id: 'issue22-methuli',
    name: 'Methuli Printers',
    tier: 'Printing Partner',
    category: 'Official Printing Partner',
    image: '/resources/partners/methuli-printers.webp',
    fallbackImage: '/resources/partners/methuli-printers.png',
    width: 500,
    height: 240,
    accentColor: '#9333ea',
    bgMode: 'light',
    description:
      'Official printing partner collaborating with Exposition Issue 22 to produce high-impact, collector-grade print editions and publication collaterals.',
  },
  {
    id: 'issue22-studio247',
    name: 'Studio 24/7',
    tier: 'Studio Partner',
    category: 'Official Studio Partner',
    image: '/resources/partners/studio-24-7.webp',
    fallbackImage: '/resources/partners/studio-24-7.jpg',
    width: 288,
    height: 288,
    accentColor: '#E8C896',
    bgMode: 'light',
    description:
      'Official studio partner powering high-fidelity podcast recordings, multimedia broadcasts, and visual content production for Exposition Issue 22.',
  },
  {
    id: 'issue22-studio-kassa',
    name: 'Studio Kassa',
    tier: 'Studio Partner',
    category: 'Official Studio Partner',
    image: '/resources/partners/studio-kassa.webp',
    fallbackImage: '/resources/partners/studio-kassa.png',
    width: 288,
    height: 288,
    accentColor: '#d97706',
    bgMode: 'light',
    description:
      'Official studio partner collaborating with Exposition Issue 22 for creative multimedia production and broadcasting.',
  },
];

/**
 * ============================================================================
 * 2. OUR PARTNERSHIP LEGACY (Previous Exposition Editions)
 * ============================================================================
 * Organizations that collaborated with Exposition across previous editions.
 */
export const LEGACY_PARTNERS: Partner[] = [
  {
    id: 'legacy-rexona',
    name: 'Rexona Unilever',
    tier: 'Title Partner',
    category: 'Youth & Brand Collaboration',
    image: '/resources/partners/rexona.webp',
    fallbackImage: '/resources/partners/rexona.png',
    width: 200,
    height: 200,
    accentColor: '#d97706',
    bgMode: 'light',
    description: 'Title partner for previous editions of Exposition magazine.',
  },
  {
    id: 'legacy-cima',
    name: 'AICPA & CIMA',
    tier: 'Platinum Partner',
    category: 'Global Finance & Leadership',
    image: '/resources/partners/aicpa-cima.webp',
    fallbackImage: '/resources/partners/aicpa-cima.png',
    width: 400,
    height: 68,
    accentColor: '#38bdf8',
    bgMode: 'light',
    description: 'Global accounting and strategic finance partner for previous editions.',
  },
  {
    id: 'legacy-gtn',
    name: 'GTN Group',
    tier: 'Platinum Partner',
    category: 'FinTech Infrastructure',
    image: '/resources/partners/gtn-group.webp',
    fallbackImage: '/resources/partners/gtn-group.png',
    width: 356,
    height: 200,
    accentColor: '#38bdf8',
    bgMode: 'light',
    description: 'FinTech and institutional investment infrastructure partner.',
  },
  {
    id: 'legacy-efl',
    name: 'EFL 3PL',
    tier: 'Gold Partner',
    category: 'Supply Chain & Logistics',
    image: '/resources/partners/3PL-efl.webp',
    fallbackImage: '/resources/partners/3PL-efl.jpg',
    width: 200,
    height: 200,
    accentColor: '#fbbf24',
    bgMode: 'light',
    description: 'Global freight forwarding and supply chain logistics partner.',
  },
  {
    id: 'legacy-celsius',
    name: 'Celsius IT',
    tier: 'Silver Partner',
    category: 'Enterprise IT Solutions',
    image: '/resources/partners/celsius-it.webp',
    fallbackImage: '/resources/partners/celsius-it.png',
    width: 200,
    height: 200,
    accentColor: '#cbd5e1',
    bgMode: 'light',
    description: 'Cloud technology and digital engineering solutions partner.',
  },
  {
    id: 'legacy-digital365',
    name: 'Digital 365',
    tier: 'Silver Partner',
    category: 'Digital Media & Broadcast',
    image: '/resources/partners/digital-365.webp',
    fallbackImage: '/resources/partners/digital-365.png',
    width: 182,
    height: 200,
    accentColor: '#cbd5e1',
    bgMode: 'light',
    description: 'Digital media and modern communications partner.',
  },
  {
    id: 'legacy-xpressjobs',
    name: 'Xpress Jobs',
    tier: 'Recruitment Partner',
    category: 'Career Platform',
    image: '/resources/partners/xpress-jobs.webp',
    fallbackImage: '/resources/partners/xpress-jobs.png',
    width: 382,
    height: 200,
    accentColor: '#38bdf8',
    bgMode: 'light',
    description: 'Talent recruitment and graduate career development partner.',
  },
  {
    id: 'legacy-nestle',
    name: 'Nestlé / Nescafé',
    tier: 'Beverage Partner',
    category: 'Sustainable Industry',
    image: '/resources/partners/nestle.webp',
    fallbackImage: '/resources/partners/nestle.png',
    width: 283,
    height: 200,
    accentColor: '#fbbf24',
    bgMode: 'light',
    description: 'Official refreshment and beverage sponsor across previous editions.',
  },
  {
    id: 'legacy-nowyouseeme',
    name: 'NowYouSeeMe',
    tier: 'Photography Partner',
    category: 'Visual Media',
    image: '/resources/partners/nowyouseeme.webp',
    fallbackImage: '/resources/partners/nowyouseeme.png',
    width: 400,
    height: 120,
    accentColor: '#cbd5e1',
    bgMode: 'light',
    description: 'Official event photography and moment capture partner.',
  },
  {
    id: 'legacy-pwh',
    name: 'PW Holdings',
    tier: 'Corporate Partner',
    category: 'Industrial Solutions',
    image: '/resources/partners/pwh.webp',
    fallbackImage: '/resources/partners/pwh.jpg',
    width: 400,
    height: 118,
    accentColor: '#cbd5e1',
    bgMode: 'light',
    description: 'Strategic co-partner supporting undergraduate innovation.',
  },
];
