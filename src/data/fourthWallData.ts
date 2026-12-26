export interface SiteAnnotationPin {
  xPct: number;
  yPct: number;
  label: string;
}

export interface FourthWallSite {
  id: 'portfolio' | 'zensick' | 'xy' | 'tanish' | 'atlas';
  index: string;
  name: string;
  domainLabel: string;
  liveUrl: string | null;
  category: string;
  headline: string;
  subline?: string;
  body: string;
  contribution: string;
  behindBuildNote: string;
  ghostType: string;
  desktopImage: string | null;
  mobileImage: string | null;
  desktopImageAlt: string;
  isLiveMirror?: boolean;
  edgeTag: string;
  hasLedgerLines?: boolean;
  pins: SiteAnnotationPin[];
  theme: {
    bg: string;
    surface: string;
    ink: string;
    muted: string;
    accent: string;
    accentInk: string;
    line: string;
    badgeBg: string;
  };
}

/**
 * Verified live website showcase data for The Fourth Wall sequence.
 * Desktop (1440px) and mobile (390px) multi-fold captures are stored in public/assets/sites/.
 */
export const FOURTH_WALL_SITES: FourthWallSite[] = [
  {
    id: 'portfolio',
    index: '01',
    name: 'Vyom, Explained.',
    domainLabel: 'vyom-explained · live session',
    liveUrl: null,
    category: 'Anti-Portfolio · Interactive Story',
    headline: 'You’re currently inside this one.',
    subline: 'Hope you’re enjoying your stay.',
    body: 'Built so a hiring manager experiences hooks, pacing, evidence hierarchy and conversion thinking firsthand instead of scanning static bullet points claiming I understand them.',
    contribution: 'Concept · Narrative · Motion Choreography · AI-Assisted Build',
    behindBuildNote:
      'Started with one annoyance: why do people who work in attention and storytelling publish identical three-card templates?',
    ghostType: 'ANTI-PORTFOLIO',
    desktopImage: null,
    mobileImage: null,
    desktopImageAlt: 'Live interactive mirror of Vyom, Explained.',
    isLiveMirror: true,
    edgeTag: 'YOU ARE HERE · LIVE MIRROR',
    pins: [
      { xPct: 22, yPct: 38, label: '01 · Hook breaks expectations first' },
      { xPct: 68, yPct: 66, label: '02 · Real figures with honest caveats' },
    ],
    theme: {
      bg: '#EFEFEF',
      surface: '#FFFFFF',
      ink: '#111111',
      muted: '#575757',
      accent: '#E12D1E',
      accentInk: '#FFFFFF',
      line: 'rgba(17, 17, 17, 0.13)',
      badgeBg: 'rgba(225, 45, 30, 0.08)',
    },
  },
  {
    id: 'zensick',
    index: '02',
    name: 'ZENSICK',
    domainLabel: 'zensick.in',
    liveUrl: 'https://www.zensick.in/',
    category: '360° Growth Company · Agency Website',
    headline:
      'Turns out, building your own agency’s website is particularly difficult when you’re also its most annoying client.',
    body: 'Recently redesigned from the ground up: analytics-first framing, GA4 + GTM attribution stack up front, and sharp red-on-obsidian contrast built to sell measurable growth instead of vague retainers.',
    contribution: 'Positioning · Copywriting · Visual Direction · AI-Assisted Build',
    behindBuildNote:
      'Rebuilt ZENSICK’s own site after realizing nobody cares about "holistic digital solutions" when they just want clean tracking and profitable ads.',
    ghostType: 'WE DON’T GUESS.',
    desktopImage: '/assets/sites/zensick-desktop.webp',
    mobileImage: '/assets/sites/zensick-mobile.webp',
    desktopImageAlt: 'ZENSICK live site showing WE DON’T GUESS. we PREDICT. on dark crimson canvas',
    edgeTag: 'ANALYTICS-FIRST AGENCY REBUILD',
    pins: [
      { xPct: 24, yPct: 32, label: 'Mixed condensed + italic hook' },
      { xPct: 72, yPct: 74, label: 'Floating telemetry proof stack' },
    ],
    theme: {
      bg: '#0E0F15',
      surface: '#161720',
      ink: '#FAFAFA',
      muted: '#A6A7B2',
      accent: '#F03D1F',
      accentInk: '#FFFFFF',
      line: 'rgba(250, 250, 250, 0.14)',
      badgeBg: 'rgba(240, 61, 31, 0.16)',
    },
  },
  {
    id: 'xy',
    index: '03',
    name: 'XY Essentials',
    domainLabel: 'xyessentials.com',
    liveUrl: 'https://xyessentials.com/',
    category: 'D2C Men’s Skincare · Ecommerce Storefront',
    headline: 'Skincare. Except the website also had to care about conversions.',
    body: 'Positioned right next to a man’s everyday essentials ("WALLET. WATCH. skincare."), pairing studio photography with instant COD, dermatological trust strips and direct routine shopping.',
    contribution: 'Positioning · Conversion UX · Storefront Flow · AI-Assisted Build',
    behindBuildNote:
      'Most men’s skincare sites look clinical or patronising. Framing it inside daily carry made the purchase feel normal in four seconds.',
    ghostType: 'WALLET. WATCH.',
    desktopImage: '/assets/sites/xy-desktop.webp',
    mobileImage: '/assets/sites/xy-mobile.webp',
    desktopImageAlt: 'XY Essentials live storefront showing WALLET. WATCH. skincare. flat-lay hero',
    edgeTag: 'ROUTINE + TRUST CONVERSION STRIP',
    pins: [
      { xPct: 26, yPct: 22, label: 'Everyday-carry framing over jargon' },
      { xPct: 66, yPct: 86, label: 'Trust badges right above Shop the Routine' },
    ],
    theme: {
      bg: '#142B16',
      surface: '#1B381E',
      ink: '#F4F6EE',
      muted: '#B5C5B1',
      accent: '#BEE86B',
      accentInk: '#102412',
      line: 'rgba(244, 246, 238, 0.16)',
      badgeBg: 'rgba(190, 232, 107, 0.16)',
    },
  },
  {
    id: 'tanish',
    index: '04',
    name: 'Tanish Creation',
    domainLabel: 'tanishcreation.in',
    liveUrl: 'https://www.tanishcreation.in/',
    category: 'Sanganer Textile Mill · B2B Catalogue & Identity',
    headline: 'Taking a 1959 Jaipur mill online without turning it into a noisy marketplace.',
    subline: 'We also designed their TC monogram logo.',
    body: 'Led their online build and brand identity: archival typography, a visual fabric swatch wall from their 20,000-design library, and an explicit 500-metre B2B filter built straight into the experience.',
    contribution: 'Logo Design (TC) · Brand Identity · B2B UX · AI-Assisted Build',
    behindBuildNote:
      'Had to tell two audiences different things on the very first screen: 1959 craft heritage for serious garment buyers, 500m MOQ so retail shoppers self-filter early.',
    ghostType: 'SINCE 1959',
    desktopImage: '/assets/sites/tanish-desktop.webp',
    mobileImage: '/assets/sites/tanish-mobile.webp',
    desktopImageAlt: 'Tanish Creation live website with custom TC logo and Sanganer fabric swatch gallery',
    edgeTag: 'TC MONOGRAM + 20,000-PRINT ARCHIVE',
    pins: [
      { xPct: 22, yPct: 19, label: 'Custom TC monogram designed in-house' },
      { xPct: 66, yPct: 76, label: '20,000-print swatch archive + 500m MOQ' },
    ],
    theme: {
      bg: '#F8F8F6',
      surface: '#FFFFFF',
      ink: '#14202E',
      muted: '#536070',
      accent: '#1E3A5F',
      accentInk: '#FFFFFF',
      line: 'rgba(20, 32, 46, 0.14)',
      badgeBg: 'rgba(30, 58, 95, 0.08)',
    },
  },
  {
    id: 'atlas',
    index: '05',
    name: 'Atlas Accountants',
    domainLabel: 'atlasaccountantsusa.com',
    liveUrl: 'https://www.atlasaccountantsusa.com/',
    category: 'Contractor Bookkeeping · Advisory Site',
    headline: 'Making accounting look interesting.',
    subline: 'Yes, accounting.',
    body: 'Ruled ledger paper, amber highlights and a concrete sample statement ("Riverside Remodel · +13.4% net margin") so contractors immediately understand why job-costed bookkeeping matters.',
    contribution: 'Positioning · Copywriting · Visual System · AI-Assisted Build',
    behindBuildNote:
      'Instead of stock photos of smiling calculators, we led with the exact question contractors lose sleep over: which jobs actually made money.',
    ghostType: 'YES, ACCOUNTING.',
    desktopImage: '/assets/sites/atlas-desktop.webp',
    mobileImage: '/assets/sites/atlas-mobile.webp',
    desktopImageAlt: 'Atlas Accountants live website on ruled paper showing Riverside Remodel job report',
    edgeTag: 'JOB-COSTED LEDGER PAPER',
    hasLedgerLines: true,
    pins: [
      { xPct: 48, yPct: 22, label: 'Highlighted ledger-paper headline' },
      { xPct: 64, yPct: 82, label: 'Sample job-costed P&L card up front' },
    ],
    theme: {
      bg: '#F4EFE6',
      surface: '#FCF9F3',
      ink: '#1D2531',
      muted: '#5B574F',
      accent: '#E26114',
      accentInk: '#FFFFFF',
      line: 'rgba(29, 37, 49, 0.14)',
      badgeBg: 'rgba(226, 97, 20, 0.11)',
    },
  },
];
