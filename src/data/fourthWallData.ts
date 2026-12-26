export interface FourthWallSite {
  id: 'portfolio' | 'zensick' | 'xy' | 'qotn' | 'atlas';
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
  desktopImageAlt: string;
  secondaryImage?: string | null;
  dropSlotPath?: string;
  isLiveMirror?: boolean;
  edgeTag: string;
  edgeItems: string[];
  theme: {
    bg: string;
    surface: string;
    ink: string;
    muted: string;
    accent: string;
    line: string;
    badgeBg: string;
  };
}

/**
 * Structured project showcase data for The Fourth Wall sequence.
 * Verified URLs/assets are wired directly; un-supplied screenshots use an explicit
 * development preview slot until real captures are placed under public/assets/sites/.
 */
export const FOURTH_WALL_SITES: FourthWallSite[] = [
  {
    id: 'portfolio',
    index: '01',
    name: 'Vyom, Explained.',
    domainLabel: 'vyom-explained · live session',
    liveUrl: null,
    category: 'Anti-Portfolio · Editorial Interactive',
    headline: 'You’re currently inside this one.',
    subline: 'Hope you’re enjoying your stay.',
    body: 'Designed so a hiring manager experiences hooks, pacing, evidence hierarchy and conversion thinking firsthand rather than reading bullet points claiming I know how they work.',
    contribution: 'Concept · Narrative · Art Direction · AI-Assisted Frontend',
    behindBuildNote:
      'Every scroll transition was storyboarded around one question: how fast can a portfolio stop feeling like a template?',
    ghostType: 'ANTI-PORTFOLIO',
    desktopImage: null,
    desktopImageAlt: 'Live interactive mirror of Vyom, Explained.',
    isLiveMirror: true,
    edgeTag: 'YOU ARE HERE · RECURSIVE OBJECT',
    edgeItems: ['00 Open', '03 Tanish', '04 XY', '05 Red Pen', '07 Big Four'],
    theme: {
      bg: '#EFEFEF',
      surface: '#FFFFFF',
      ink: '#111111',
      muted: '#575757',
      accent: '#E12D1E',
      line: 'rgba(17, 17, 17, 0.12)',
      badgeBg: 'rgba(225, 45, 30, 0.08)',
    },
  },
  {
    id: 'zensick',
    index: '02',
    name: 'ZENSICK',
    domainLabel: 'zensick.in',
    liveUrl: 'https://zensick.in',
    category: 'Integrated Marketing Business · Agency Site',
    headline:
      'Turns out, building your own agency’s website is particularly difficult when you’re also its most annoying client.',
    body: 'ZENSICK is my own integrated marketing business under MHCIIE. Its website had to clearly position our strategy, paid acquisition, creative direction and tracking work without sounding like a cliché agency template.',
    contribution: 'Positioning · Copywriting · Visual Direction · AI-Assisted Build',
    behindBuildNote:
      'Rewrote the hero headline six times between lectures because “full-service growth agency” sounded like wallpaper.',
    ghostType: 'WE DON’T GUESS.',
    desktopImage: '/assets/zensick-cafe.jpg',
    desktopImageAlt: 'ZENSICK live site on laptop displaying We Don’t Guess. We Predict.',
    secondaryImage: '/assets/desk-night.jpg',
    dropSlotPath: 'public/assets/sites/zensick-desktop.png',
    edgeTag: 'ACTUAL SITE ON DESK · ZENSICK.IN',
    edgeItems: ['We Don’t Guess.', 'We Predict.', 'MHCIIE Incubated', 'Growth + Tracking'],
    theme: {
      bg: '#080B14',
      surface: '#101627',
      ink: '#F4F7FF',
      muted: '#9CA8C7',
      accent: '#3B82F6',
      line: 'rgba(244, 247, 255, 0.14)',
      badgeBg: 'rgba(59, 130, 246, 0.16)',
    },
  },
  {
    id: 'xy',
    index: '03',
    name: 'XY Essentials',
    domainLabel: 'xy essentials · storefront preview slot',
    liveUrl: null,
    category: 'D2C Men’s Skincare · Conversion Storefront',
    headline: 'Skincare. Except the website also had to care about conversions.',
    body: 'Built around the gap between clicking an ad and trusting a first-time skincare purchase: fast mobile clarity, immediate product differentiation, and clean checkout pathing.',
    contribution: 'Conversion UX · Landing Structure · E-Commerce Flow · AI-Assisted Build',
    behindBuildNote:
      'A pretty skincare page collapses if a buyer on mobile still cannot tell why this formula beats what is already in their shower.',
    ghostType: 'CLARITY OR BOUNCE',
    desktopImage: null,
    desktopImageAlt: 'XY Essentials storefront preview slot awaiting capture',
    dropSlotPath: 'public/assets/sites/xy-desktop.png',
    edgeTag: 'MOBILE CONVERSION ARCHITECTURE',
    edgeItems: ['4s Ad Click', 'Above-Fold Clarity', 'Ingredient Proof', 'Checkout Flow'],
    theme: {
      bg: '#0F1615',
      surface: '#17211F',
      ink: '#EDF2F0',
      muted: '#9AB0A9',
      accent: '#78A89B',
      line: 'rgba(237, 242, 240, 0.13)',
      badgeBg: 'rgba(120, 168, 155, 0.14)',
    },
  },
  {
    id: 'qotn',
    index: '04',
    name: 'QOTN',
    domainLabel: 'qotn · editorial storefront slot',
    liveUrl: null,
    category: 'D2C Apparel · Brand & Storefront',
    headline: 'Fashion brands don’t just sell clothes. Their websites need to sell a feeling.',
    body: 'Shaped to let visual attitude, pacing and product presentation carry the brand mood instead of burying garments inside noisy ecommerce grids.',
    contribution: 'Brand Taste · Visual Pacing · Storefront Direction · AI-Assisted Build',
    behindBuildNote:
      'Removed anything that made apparel browse feel like a hardware catalogue; typography and breathing room do half the selling.',
    ghostType: 'SELL THE FEELING',
    desktopImage: null,
    desktopImageAlt: 'QOTN apparel website preview slot awaiting capture',
    dropSlotPath: 'public/assets/sites/qotn-desktop.png',
    edgeTag: 'APPAREL LOOKBOOK GRAMMAR',
    edgeItems: ['Visual Attitude', 'Garment Space', 'Editorial Pacing', '90-Day Identity'],
    theme: {
      bg: '#17110E',
      surface: '#231A15',
      ink: '#F5EDE4',
      muted: '#BFA999',
      accent: '#D96B43',
      line: 'rgba(245, 237, 228, 0.14)',
      badgeBg: 'rgba(217, 107, 67, 0.16)',
    },
  },
  {
    id: 'atlas',
    index: '05',
    name: 'Atlas Accountants',
    domainLabel: 'atlas accountants · preview slot',
    liveUrl: null,
    category: 'Advisory & Accounting · Service Website',
    headline: 'Making accounting look interesting.',
    subline: 'Yes, accounting.',
    body: 'Turned a traditionally stiff B2B compliance category into a clear, approachable site that communicates competence quickly without sounding like a textbook.',
    contribution: 'Positioning · Information Architecture · Service Copy · AI-Assisted Build',
    behindBuildNote:
      'Half the challenge in professional services is convincing a founder they will actually enjoy emailing the firm.',
    ghostType: 'YES, ACCOUNTING.',
    desktopImage: null,
    desktopImageAlt: 'Atlas Accountants preview slot awaiting capture',
    dropSlotPath: 'public/assets/sites/atlas-desktop.png',
    edgeTag: 'CLEAR SERVICE LEDGER',
    edgeItems: ['Zero Jargon', 'Direct Trust', 'Approachable Tone', 'Clear Enquiry'],
    theme: {
      bg: '#0B1712',
      surface: '#13241D',
      ink: '#F2F4EE',
      muted: '#99B2A5',
      accent: '#34A876',
      line: 'rgba(242, 244, 238, 0.14)',
      badgeBg: 'rgba(52, 168, 118, 0.16)',
    },
  },
];
