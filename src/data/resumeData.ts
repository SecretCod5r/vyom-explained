export interface ResumeExperience {
  role: string;
  organisation: string;
  context?: string;
  period: string;
  bullets: string[];
}

export const RESUME_DATA = {
  name: 'VYOM',
  headline: 'Growth Marketing & Strategy | Customer Acquisition | Marketing Analytics',
  contact: {
    email: 'vyomyadav84@gmail.com',
    workEmail: 'vyom@zensick.in',
    linkedin: 'linkedin.com/in/vyom-decoded',
    linkedinUrl: 'https://www.linkedin.com/in/vyom-decoded',
    website: 'zensick.in',
    note: 'Direct phone number omitted from public web view; available on request via email.',
  },
  summary:
    'Founder of ZENSICK, an integrated marketing business incubated under MHCIIE, Hansraj College, serving D2C, B2B and SaaS clients across acquisition strategy, funnel design, creative direction and analytics. Pairs hands-on client work with an Economics degree and a data-led approach to growth.',
  experience: [
    {
      role: 'Founder & CEO',
      organisation: 'ZENSICK',
      context: 'Integrated marketing business incubated under MHCIIE, Hansraj College',
      period: 'May 2025 – Present',
      bullets: [
        'Tanish Creation (B2B textile manufacturer): brought the manufacturer online and led a three-month customer acquisition engagement on a ₹12,000 monthly ad budget, targeting wholesalers, manufacturers and distributors. Grew Instagram from zero to 1,300+ followers and supported wholesale buyer acquisition, including an order from FirstCry India and a client-reported ₹30 lakh online bulk order during the engagement (sourced through the new online channel, without claiming standalone ad-only ROAS).',
        'XY Essentials (D2C men’s skincare): contributed to funnel optimisation, landing page improvements and conversion tracking; oversaw team-led paid campaigns that achieved 3.2x ROAS.',
        'VYRE (D2C fashion): led the Shopify storefront build and oversaw GA4, Meta Pixel, Conversion API and performance dashboard setup, establishing the brand’s e-commerce and measurement foundation.',
        'Growth strategy: built a SaaS growth plan for StarrVault (positioning, customer journeys, acquisition funnels, retention) and a 90-day content and brand growth strategy for QOTN (D2C apparel).',
        'Client delivery & operations: run discovery, market research, competitor analysis and segmentation; executed research-led outbound to 37 D2C brands and managed proposals, recruitment and cross-functional delivery workflows.',
      ],
    },
    {
      role: 'Head of Marketing',
      organisation: 'Veyora',
      context: 'Full-time, remote (early-stage business)',
      period: 'Jun 2025 – Oct 2025',
      bullets: [
        'Planned brand content and social media campaigns, and built the influencer outreach strategy and creator partnerships.',
        'Wrote internal SOPs to standardise marketing operations.',
      ],
    },
  ] as ResumeExperience[],
  competencies: [
    {
      group: 'Growth Marketing',
      items: 'Customer acquisition, funnel analysis, conversion optimisation, go-to-market strategy, customer journeys, retention',
    },
    {
      group: 'Marketing Strategy',
      items: 'Market research, competitor analysis, segmentation, brand positioning, consumer behaviour, creative and content strategy',
    },
    {
      group: 'Marketing Analytics',
      items: 'KPI interpretation, campaign performance analysis, attribution fundamentals, conversion tracking, reporting',
    },
    {
      group: 'Business & Leadership',
      items: 'Team management, client strategy, business development, marketing operations',
    },
    {
      group: 'Tools',
      items: 'GA4, Meta Business Suite, Shopify, Looker Studio, Google Sheets, Canva, Notion, AI-assisted workflows',
    },
  ],
  education: [
    {
      degree: 'B.A. (Hons.) Economics',
      institution: 'Hansraj College, University of Delhi',
      period: '2025 – 2028',
      detail: 'Coursework: Microeconomics, Macroeconomics, Statistics, Mathematics for Economics, Financial Management.',
    },
    {
      degree: 'Class XII (94.4%) & Class X (93%)',
      institution: 'Bal Bharati Public School, Manesar',
      period: '2023 – 2025',
      detail: 'Commerce with Mathematics.',
    },
  ],
  leadership: [
    'Media & Communications Head, Entrepreneurship Cell, Hansraj College (Sep 2025 – Present)',
    'Member, Project Department, MarkUs, The Marketing Society, Hansraj College (Sep 2025 – May 2026)',
  ],
  development:
    'Forage virtual job simulations (2025): Deloitte Australia (Data Analytics); Commonwealth Bank (Intro to Data Science); British Airways (Data Science); BCG (Data for Decision Makers).',
};
