export type EvidenceCode = 'V' | 'R1' | 'R2' | 'T' | 'I' | 'H';

export interface EvidenceTagMeta {
  code: EvidenceCode;
  label: string;
  meaning: string;
}

export const EVIDENCE_LEGEND: EvidenceTagMeta[] = [
  {
    code: 'V',
    label: 'Verified in report [V]',
    meaning: 'Official India webpage or PDF opened and read directly on 19 Oct 2026 during report assembly.',
  },
  {
    code: 'R1',
    label: 'AI Stream 1 [R1]',
    meaning: 'Reported in the ChatGPT edition (18 Oct 2026). Unverified unless cross-checked with [V].',
  },
  {
    code: 'R2',
    label: 'AI Stream 2 [R2]',
    meaning: 'Reported in the Perplexity edition (18 Oct 2026). Unverified unless cross-checked with [V].',
  },
  {
    code: 'T',
    label: 'Third-party [T]',
    meaning: 'Secondary press or industry coverage.',
  },
  {
    code: 'I',
    label: 'Interpretation [I]',
    meaning: 'Reasoned strategic reading of observed evidence.',
  },
  {
    code: 'H',
    label: 'Hypothesis [H]',
    meaning: 'Testable proposition; cannot be confirmed without first-party analytics.',
  },
];

export interface EvidenceStatement {
  id: string;
  firm: string;
  statement: string;
  tags: EvidenceCode[];
  isDirectlyVerified: boolean;
  caveat?: string;
}

export const REPORT_FINDINGS: EvidenceStatement[] = [
  {
    id: 'f1',
    firm: 'All four firms',
    statement: 'Thought leadership is the core marketing asset across Deloitte, PwC, EY and KPMG in India, packaged as reports, surveys, podcasts, events and case stories.',
    tags: ['V', 'R1', 'R2'],
    isDirectlyVerified: true,
  },
  {
    id: 'f2',
    firm: 'EY India',
    statement: 'EY India’s newsroom rail carried roughly 50 dated releases between July 2025 and September 2026, frequently co-branded with bodies such as CII, FICCI and IVCA.',
    tags: ['V'],
    isDirectlyVerified: true,
    caveat: 'Hand count from the public newsroom rail, approximate.',
  },
  {
    id: 'f3',
    firm: 'KPMG India',
    statement: 'KPMG India applies one recurring campaign line ("Make the Difference") across 32 outcome-led case study tiles, and its Davos report page (21 Jan 2026) carries six dated source footnotes.',
    tags: ['V'],
    isDirectlyVerified: true,
    caveat: 'Tile count recorded on inspection on 19 Oct 2026.',
  },
  {
    id: 'f4',
    firm: 'Account routing',
    statement: 'Deloitte India and EY India point their footer LinkedIn buttons at global pages, while KPMG India routes directly to its India page (kpmgindia).',
    tags: ['V'],
    isDirectlyVerified: true,
  },
  {
    id: 'f5',
    firm: 'PwC India',
    statement: 'PwC India’s Value in Motion framework estimates Indian businesses could unlock USD 9.82 trillion in gross value added by 2035 across nine growth domains, and its August 2026 digital trust report argues that content should prove its origin.',
    tags: ['V'],
    isDirectlyVerified: true,
  },
  {
    id: 'f6',
    firm: 'Global scale vs India signal',
    statement: 'Global social follower scale across these firms (~22.97M Deloitte, ~12.08M EY, ~8.56M PwC, ~6.03M KPMG) reflects worldwide branding rather than regional B2B buying intent.',
    tags: ['T'],
    isDirectlyVerified: false,
    caveat: 'External scale context only; India campaign efficiency depends on local buyer engagement.',
  },
  {
    id: 'f7',
    firm: 'Distribution hypothesis',
    statement: 'Because two of four India sites route LinkedIn links globally, India-specific LinkedIn distribution may partly depend on executive personal profiles.',
    tags: ['I', 'H'],
    isDirectlyVerified: false,
    caveat: 'Hypothesis only; personal executive profiles were inaccessible.',
  },
  {
    id: 'f8',
    firm: 'Decision framing hypothesis',
    statement: 'Audience-specific Decision Notes paired with a visible Receipt strip could earn more qualified report clicks and saves per 1,000 impressions than generic report announcements.',
    tags: ['H'],
    isDirectlyVerified: false,
    caveat: 'Untested hypothesis designed for a 30-day baseline-first pilot.',
  },
];

export interface DisagreementRow {
  question: string;
  stream1: string;
  stream2: string;
  resolution: string;
  verifiedTag: EvidenceCode;
}

export const AI_DISAGREEMENTS: DisagreementRow[] = [
  {
    question: 'Is KPMG India marketing distinctive?',
    stream1: 'Yes: cited topic hubs, events and structured reports.',
    stream2: 'Less distinctive compared with peer firms.',
    resolution: 'Rejected the second claim after direct inspection showed one campaign grammar ("Make the Difference") across 32 tiles plus six dated footnotes on the Davos page.',
    verifiedTag: 'V',
  },
  {
    question: 'Which firm makes the sharpest speculative case study?',
    stream1: 'Recommended PwC India (framed around decision utility).',
    stream2: 'Recommended EY India (citing newsroom breadth and startup cases).',
    resolution: 'Selected PwC India because its August 2026 digital trust thesis literally argues for content provenance, making "Receipts" an extension of its own idea. Kept EY India as runner-up.',
    verifiedTag: 'I',
  },
  {
    question: 'How are India LinkedIn accounts structured?',
    stream1: 'Did not separate India pages from global pages.',
    stream2: 'Claimed India verification was outstanding.',
    resolution: 'Direct inspection of India site footers settled it: KPMG India links its own page; Deloitte and EY route to global pages; PwC India remained unverified.',
    verifiedTag: 'V',
  },
];

export interface RedactedLimit {
  id: string;
  label: string;
  reason: string;
}

export const REDACTED_LIMITS: RedactedLimit[] = [
  {
    id: 'red-1',
    label: 'Partner & executive distribution mechanics',
    reason: 'Measured positioning and public page funnels rather than internal partner-level posting analytics.',
  },
  {
    id: 'red-2',
    label: 'Individual social post conversion lift',
    reason: 'Public feed activity shows messaging cadence and framing, never private pipeline yield.',
  },
  {
    id: 'red-3',
    label: 'Paid B2B promotion budgets',
    reason: 'Excluded from outside-in public positioning scope; focus stayed on owned content architecture.',
  },
  {
    id: 'red-4',
    label: 'First-party CRM & RFP attribution',
    reason: 'Internal firm data. This audit specifically evaluates external brand positioning, research framing and decision utility.',
  },
];
