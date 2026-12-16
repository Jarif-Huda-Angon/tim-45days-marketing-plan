export type PhaseKey = 'p1' | 'p2' | 'p3';

export type LeadStage =
  | 'DM Sent'
  | 'Warm Reply'
  | 'Loom Audit'
  | 'Call Booked'
  | 'Closed Won';

export type LeadVertical =
  | 'Cyprus Real Estate'
  | 'Hospitality & Retail'
  | 'LinkedIn B2B'
  | 'EdTech & SaaS';

export type OutreachChannel = 'Instagram' | 'LinkedIn' | 'WhatsApp' | 'Email';

export interface GrowthPillar {
  id: string;
  label: string;
  roleTag: string;
  title: string;
  domain: string;
  description: string;
  targetOutcome: string;
}

export interface QuotaItem {
  id: string;
  text: string;
  cadence: string;
}

export interface TeamRole {
  id: string;
  name: string;
  title: string;
  timeBudget: string;
  laneBadge: string;
  summary: string;
  kpiNote: string;
  quotas: QuotaItem[];
}

export interface PhaseLane {
  lane: string;
  detail: string;
}

export interface SprintPhase {
  key: PhaseKey;
  index: string;
  dayRange: string;
  title: string;
  goal: string;
  lanes: PhaseLane[];
}

export interface OfferTier {
  id: string;
  step: string;
  name: string;
  price: string;
  turnaround: string;
  audience: string;
  deliverables: string[];
  upsellBridge: string;
  featured?: boolean;
}

export interface ScriptTemplate {
  id: string;
  category: 'first-touch' | 'follow-up' | 'objection';
  label: string;
  channel: string;
  timingOrTrigger: string;
  body: string;
}

export interface AgencyLink {
  id: string;
  category: string;
  title: string;
  urlDisplay: string;
  copyValue: string;
  primary?: boolean;
}

export interface LeadRecord {
  id: string;
  company: string;
  contactName: string;
  vertical: LeadVertical;
  channel: OutreachChannel;
  stage: LeadStage;
  estimatedValueEur: number;
  lastTouchNote: string;
  updatedAt: string;
}

export interface FunnelAssumptions {
  prospectsContacted: number;
  replyRatePct: number;
  auditRatePct: number;
  callRatePct: number;
  closeRatePct: number;
  avgDealEur: number;
}

export interface ScholarBridgeAssumptions {
  candidatesTargeted: number;
  paidConversionPct: number;
  monthlyPriceUsd: number;
}

export interface MonetizationStep {
  step: string;
  title: string;
  metric: string;
  detail: string;
}

export interface NightlyQuotaItem {
  id: string;
  number: string;
  title: string;
  targetMetric: string;
  owner: string;
  detail: string;
}

export interface CaseStudyProof {
  id: string;
  client: string;
  vertical: string;
  urlOrType: string;
  outcomeSummary: string;
  copySnippet: string;
}

export const PORTFOLIO_CASE_PROOFS: CaseStudyProof[] = [
  {
    id: 'case-nelaza',
    client: 'Nelaza Ltd',
    vertical: 'Cyprus Real Estate',
    urlOrType: 'nelazaltd.com',
    outcomeSummary:
      'Custom high-speed Cyprus property portal built for mobile browsing and direct WhatsApp buyer inquiries.',
    copySnippet:
      'Case Proof — Nelaza Ltd (nelazaltd.com): Custom Cyprus real estate portal engineered by TIM for mobile speed and direct WhatsApp lead capture.',
  },
  {
    id: 'case-liotatis',
    client: 'Liotatis Lotier',
    vertical: 'Cyprus E-Commerce',
    urlOrType: 'liotatislotier.com',
    outcomeSummary:
      'Branded Cyprus e-commerce storefront designed for fast catalog browsing and frictionless checkout.',
    copySnippet:
      'Case Proof — Liotatis Lotier (liotatislotier.com): Custom Cyprus e-commerce storefront built by TIM for fast mobile shopping and direct orders.',
  },
  {
    id: 'case-4uedu',
    client: '4uEducation',
    vertical: 'EdTech Admissions CRM',
    urlOrType: 'Custom B2B CRM',
    outcomeSummary:
      'End-to-end admissions pipeline CRM automating student intake, counselor follow-ups, and status tracking.',
    copySnippet:
      'Case Proof — 4uEducation CRM: Custom admissions & lead-tracking CRM built by TIM to eliminate manual spreadsheet follow-ups.',
  },
  {
    id: 'case-sesula',
    client: 'Sesula Kalamaki',
    vertical: 'Cyprus Hospitality',
    urlOrType: 'Restaurant Web Platform',
    outcomeSummary:
      'Mobile-first Cyprus dining platform turning Instagram food traffic into direct menu views and table inquiries.',
    copySnippet:
      'Case Proof — Sesula Kalamaki: Cyprus restaurant web platform built by TIM to convert social traffic into direct dining & takeaway orders.',
  },
  {
    id: 'case-aim',
    client: 'AIM · AI Mechanics',
    vertical: 'IG-to-Web & AI Reels',
    urlOrType: 'aim.theitmechanics.com',
    outcomeSummary:
      'AI Mechanics (AIM) platform converting Instagram feeds into live mobile storefronts and turning property photos into 10-sec motion reels.',
    copySnippet:
      'Case Proof — AIM · AI Mechanics (aim.theitmechanics.com): Instant Instagram-to-Website storefront builder & AI motion reel engine built by TIM.',
  },
  {
    id: 'case-draw',
    client: 'D-Raw',
    vertical: 'Brand & Digital Build',
    urlOrType: 'Custom Web Experience',
    outcomeSummary:
      'Distinctive brand-first web build engineered for visual impact and fast mobile performance.',
    copySnippet:
      'Case Proof — D-Raw: High-contrast brand web build crafted by TIM (theitmechanics.com) for speed and creative differentiation.',
  },
];

export const DEFAULT_FUNNEL_ASSUMPTIONS: FunnelAssumptions = {
  prospectsContacted: 150,
  replyRatePct: 28,
  auditRatePct: 55,
  callRatePct: 45,
  closeRatePct: 35,
  avgDealEur: 1450,
};

export const DEFAULT_SCHOLARBRIDGE_ASSUMPTIONS: ScholarBridgeAssumptions = {
  candidatesTargeted: 1000,
  paidConversionPct: 10,
  monthlyPriceUsd: 10,
};

export const SCHOLARBRIDGE_MONETIZATION_STEPS: MonetizationStep[] = [
  {
    step: 'Stage 01 · Free Acquisition',
    title: 'Land 1,000 Student Candidates',
    metric: '1,000 Candidates',
    detail:
      'Daily drops across scholarship FB groups, Reddit, WhatsApp hubs & Google Play ASO bring candidates in free for instant university and professor matching.',
  },
  {
    step: 'Stage 02 · Pro Paywall ($10/mo)',
    title: 'Convert 10% to Monthly Plan',
    metric: '100 Paid ($10/mo)',
    detail:
      'Candidates upgrade to the $10/month ScholarBridge Pro plan for unlimited AI professor outreach drafts, funded grant deadline alerts, and pipeline tracking.',
  },
  {
    step: 'Stage 03 · App Recurring Revenue',
    title: 'Compounding SaaS Cashflow',
    metric: '$1,000/mo MRR',
    detail:
      'At 1,000 active candidates with a 10% conversion rate, 100 subscribers generate $1,000/month recurring revenue ($12,000/year run-rate) alongside agency retainers.',
  },
];

export const NIGHTLY_REPORT_QUOTAS: NightlyQuotaItem[] = [
  {
    id: 'nq-1',
    number: '01',
    title: 'Cyprus Real Estate Outbound',
    targetMetric: '15 DMs / night',
    owner: 'Manzar Bhai · Marketing Lead',
    detail:
      '15 personalized Trojan Horse DMs/emails sent with custom 10s AIM motion reels & Nelaza Ltd proof.',
  },
  {
    id: 'nq-2',
    number: '02',
    title: 'LinkedIn Warm-Up & Outreach',
    targetMetric: '15 Comments + 15 DMs',
    owner: 'Fahim Bhai + Manzar Bhai',
    detail:
      '15 strategic comments on target client posts (Fahim Bhai) + 15 connection/value DMs sent off Jarif’s LinkedIn profile (Manzar Bhai).',
  },
  {
    id: 'nq-3',
    number: '03',
    title: 'ScholarBridge Distribution',
    targetMetric: '5 Drops / night',
    owner: 'Fahim Bhai · Growth Lead',
    detail:
      '5 targeted student community posts/comments or short-form demo uploads with direct Google Play + Web link ($10/mo funnel).',
  },
  {
    id: 'nq-4',
    number: '04',
    title: 'Pipeline Tracker Updated',
    targetMetric: '100% Synced Daily',
    owner: 'Manzar Bhai + Fahim Bhai',
    detail:
      'Every reply logged nightly in the Pipeline Tracker as Warm Reply, Loom Audit Sent, or Call Booked.',
  },
];

export const GROWTH_PILLARS: GrowthPillar[] = [
  {
    id: 'pillar-re',
    label: 'Pillar 01 · Cashflow',
    roleTag: 'Primary Goal',
    title: 'Cyprus Real Estate',
    domain: 'realestate.theitmechanics.com',
    description:
      'Hunt high-ticket Cyprus agencies and developers using our live Nelaza Ltd build plus free AI property motion reels as a door-opener.',
    targetOutcome: '2–4 Paying Clients',
  },
  {
    id: 'pillar-sb',
    label: 'Pillar 02 · SaaS MRR',
    roleTag: '$10/mo Plan · 10% Paid',
    title: 'ScholarBridge App',
    domain: 'scholarbridge.jaarif.com + Android',
    description:
      'Push our Google Play & Web app to land 1,000 candidates. With 10% upgrading to the $10/mo Pro plan, 100 paid students generate $1,000/mo MRR.',
    targetOutcome: '1,000 Users · $1,000/mo',
  },
  {
    id: 'pillar-li',
    label: 'Pillar 03 · Trust Vault',
    roleTag: 'Tech Lead Brand',
    title: "Jarif's Personal LinkedIn",
    domain: 'AI Demos · CRMs · Case Studies',
    description:
      'Jarif publishes real AI and software builds 3x/week. Manzar Bhai and Fahim Bhai use those posts as live proof to DM agency owners, educators, and SMEs.',
    targetOutcome: 'Inbound + Warm DMs',
  },
  {
    id: 'pillar-local',
    label: 'Pillar 04 · Quick-Win Vertical',
    roleTag: 'IG-to-Web Storefronts',
    title: 'Cyprus Hospitality & Retail',
    domain: 'aim.theitmechanics.com (IG-to-Web)',
    description:
      'Turn Instagram-only Cyprus restaurants, bakeries, and boutiques into fast web storefronts in minutes using AIM, backed by Sesula Kalamaki and Liotatis Lotier proof.',
    targetOutcome: '2–3 Starter Sprints (€149+)',
  },
];

export const SITE_READINESS_TASKS: QuotaItem[] = [
  {
    id: 'site-1',
    text: 'Embed 15-min Cal.com / Calendly booking link on theitmechanics.com and realestate.theitmechanics.com hero & footer.',
    cadence: 'Day 0–1',
  },
  {
    id: 'site-2',
    text: 'Ensure dedicated case-study sections are linked for Nelaza Ltd, Liotatis Lotier, 4uEducation CRM, Sesula Kalamaki, AIM (AI Mechanics) & D-Raw.',
    cadence: 'Day 0–2',
  },
  {
    id: 'site-3',
    text: 'Connect the €149 Starter Sprint checkout / booking form (Stripe / Revolut Business / invoice link) with 48h delivery SLA.',
    cadence: 'Day 0–2',
  },
  {
    id: 'site-4',
    text: 'Tag every outbound link with UTM parameters (?utm_source=ig_dm / linkedin / whatsapp) + GA4 & Meta Pixel tracking.',
    cadence: 'Day 0–3',
  },
  {
    id: 'site-5',
    text: 'Pin realestate.theitmechanics.com, AIM demo reel, and ScholarBridge Play Store in Jarif LinkedIn Featured section.',
    cadence: 'Day 0–1',
  },
];

export const TEAM_ROLES: TeamRole[] = [
  {
    id: 'role-jarif',
    name: 'Jarif',
    title: 'Tech Lead',
    timeBudget: '30–45 min/day',
    laneBadge: 'Proof & Closing',
    summary:
      'Builds the products, generates AIM demos, records Loom audits, and closes discovery calls booked by the marketing team.',
    kpiNote: 'Focus: Product Proof · Loom Audits · Closing Calls',
    quotas: [
      {
        id: 'q-j1',
        text: 'Publish 3 LinkedIn posts/week (AI reels, ScholarBridge Play Store, Nelaza, 4uEducation & D-Raw builds).',
        cadence: '3x / week',
      },
      {
        id: 'q-j2',
        text: 'Use AIM (aim.theitmechanics.com) to generate 10-sec AI motion reels & instant IG-to-website demos for hot leads.',
        cadence: 'Daily batch',
      },
      {
        id: 'q-j3',
        text: 'Record 60-sec Loom website/WhatsApp audits for warm replies and lead 15-min closing calls.',
        cadence: 'As booked',
      },
      {
        id: 'q-j4',
        text: 'Host Friday 20-min Pipeline & Site Funnel Review with Manzar Bhai & Fahim Bhai.',
        cadence: 'Weekly (Fri)',
      },
    ],
  },
  {
    id: 'role-m1',
    name: 'Manzar Bhai',
    title: 'Marketing Lead',
    timeBudget: '2.5 hrs/day',
    laneBadge: 'Real Estate & B2B Outbound',
    summary:
      'Leads Cyprus Real Estate & Hospitality outbound, runs the 14-day follow-up cadence, and drives warm replies onto closing calls with Jarif.',
    kpiNote: 'KPI: 15 New DMs + 10 Follow-ups/day · 2–4 Closed Clients',
    quotas: [
      {
        id: 'q-m1-1',
        text: 'Send 15 Trojan Horse DMs/day (IG, LinkedIn, WhatsApp) to Cyprus real estate agencies & boutique hospitality brands.',
        cadence: 'Daily',
      },
      {
        id: 'q-m1-2',
        text: 'Execute Day-3, Day-7, and Day-14 follow-ups on every non-replied prospect from earlier days.',
        cadence: 'Daily',
      },
      {
        id: 'q-m1-3',
        text: 'DM 15+ decision-makers/day on LinkedIn who engage with Jarif AI, CRM, and e-commerce posts.',
        cadence: 'Daily',
      },
      {
        id: 'q-m1-4',
        text: 'Log every reply nightly in the Pipeline Tracker (Warm Reply, Loom Audit, or Call Booked).',
        cadence: 'Nightly Check-In',
      },
    ],
  },
  {
    id: 'role-m2',
    name: 'Fahim Bhai',
    title: 'Growth Lead',
    timeBudget: '2.5 hrs/day',
    laneBadge: 'ScholarBridge & LinkedIn Engine',
    summary:
      'Drives ScholarBridge Play Store downloads toward 1,000 candidates (10% @ $10/mo = $1,000/mo MRR), amplifies Jarif LinkedIn reach, and builds local SEO proof.',
    kpiNote: 'KPI: 1,000 Candidates · 100 Paid ($1,000/mo MRR) · SEO',
    quotas: [
      {
        id: 'q-m2-1',
        text: 'Post 5 daily drops of ScholarBridge (Google Play + Web link) in student Facebook, Reddit & WhatsApp communities.',
        cadence: 'Daily',
      },
      {
        id: 'q-m2-2',
        text: 'Leave 15 thoughtful comments/day from Jarif LinkedIn on target Cyprus CEO, realtor & agency posts.',
        cadence: 'Daily',
      },
      {
        id: 'q-m2-3',
        text: 'Repurpose Jarif demos into short vertical Reels/TikToks for ScholarBridge & AIM (AI Mechanics).',
        cadence: '3x / week',
      },
      {
        id: 'q-m2-4',
        text: 'Collect 2 client/user testimonials or Play Store reviews/week and route them to theitmechanics.com.',
        cadence: 'Weekly',
      },
    ],
  },
];

export const SPRINT_PHASES: SprintPhase[] = [
  {
    key: 'p1',
    index: '01',
    dayRange: 'Days 01 — 15',
    title: 'Phase 1: Ignition, Asset Drops & High-Volume Outbound',
    goal: '15 days of daily execution (~75 team hrs): scrape 200+ Cyprus targets, send ~225 Trojan DMs + 225 LinkedIn DMs, drop ScholarBridge in 30+ student hubs for 250+ installs, and post 6 showcases.',
    lanes: [
      {
        lane: '0. Agency Conversion Plumbing (Jarif · Days 1–3)',
        detail:
          'Wire 15-min booking links, €149 Starter Sprint checkout, UTM tags, GA4/Pixel, and all 6 portfolio case blocks on theitmechanics.com while daily outreach starts Day 1.',
      },
      {
        lane: '1. Cyprus Real Estate & Hospitality Blitz (Manzar Bhai · 15 Days)',
        detail:
          'Scrape & qualify 150 Cyprus real estate agencies & independent brokers (Limassol, Paphos, Nicosia, Larnaca, Paralimni) + 50 IG-only cafés/boutiques. Send 15 Trojan Horse DMs/day (~225 personalized DMs in 15 days) with custom 10-sec AIM reels + Nelaza Ltd & Sesula proof.',
      },
      {
        lane: '2. ScholarBridge ASO & 30+ Student Hubs (Fahim Bhai · 15 Days)',
        detail:
          'Optimize Google Play Store screenshots, keywords & copy. Run 5 daily drops across 30+ international student groups (FB, Reddit, Discord, WhatsApp/Telegram) — 75+ drops targeting 250+ initial Play Store installs, 5-star reviews & early $10/mo Pro upgrades.',
      },
      {
        lane: '3. Tech Lead LinkedIn Authority & Warm-Loop (All 3 · 15 Days)',
        detail:
          'Jarif publishes 6 build-in-public posts (Nelaza Ltd portal, 4uEducation AI CRM, ScholarBridge launch, AIM · AI Mechanics reels, Sesula Kalamaki, D-Raw). Fahim Bhai leaves 15 comments/day (225 total); Manzar Bhai DMs 15 engagers & ICP buyers/day (225 DMs).',
      },
    ],
  },
  {
    key: 'p2',
    index: '02',
    dayRange: 'Days 16 — 30',
    title: 'Phase 2: Follow-Up Loops, Loom Audits & Conversions',
    goal: 'Convert Days 1–15 leads via Day-3/7/14 bumps + 60-sec Loom audits into 8–12 discovery calls, recruit 5 ambassadors, and grow paid $10/mo ScholarBridge users.',
    lanes: [
      {
        lane: '1. Multi-Touch Follow-Ups & Loom Audits (Manzar Bhai + Jarif)',
        detail:
          'Manzar Bhai follows up on all Days 1–15 warm & silent leads alongside 15 fresh DMs/day; Jarif records 60-sec Loom speed/lead-capture audits pitching the €149 Starter Sprint or full portal. Target: 8–12 discovery calls booked.',
      },
      {
        lane: '2. Hospitality & Retail IG-to-Web Rollout (Manzar Bhai + Jarif)',
        detail:
          'Send instant live IG-to-Web storefront previews powered by AIM · AI Mechanics (aim.theitmechanics.com) to Cyprus boutiques and restaurants backed by Liotatis Lotier & Sesula Kalamaki proof.',
      },
      {
        lane: '3. ScholarBridge Video Shorts & 5 Ambassadors (Fahim Bhai)',
        detail:
          'Publish 15-sec demo Reels/Shorts ("How AI finds funded professors in 30 seconds") on TikTok, Shorts & LinkedIn and recruit 5 university student ambassadors (Bangladesh, India, Nigeria, Pakistan) pushing toward 650+ users & paid $10/mo upgrades.',
      },
      {
        lane: '4. Deeper Engineering Posts & Comment → Connect → DM (Jarif + Fahim Bhai)',
        detail:
          'Jarif posts 6 deeper builds (Liotatis Lotier bilingual e-commerce, AIM · AI Mechanics IG-to-Web workflow, D-Raw architecture). Fahim Bhai + Manzar Bhai execute the LinkedIn Comment → Connect → Value DM loop daily.',
      },
    ],
  },
  {
    key: 'p3',
    index: '03',
    dayRange: 'Days 31 — 45',
    title: 'Phase 3: Closing, $10/mo App Scale & Retainers',
    goal: 'Close 2–4 core agency clients, upgrade €149 buyers into full portals/retainers, cross 1,000 ScholarBridge candidates (10% paid = $1,000/mo MRR), and publish fresh proof.',
    lanes: [
      {
        lane: '1. Close Core Builds & €149 Upsells (Jarif + Manzar Bhai)',
        detail:
          'Close 2–4 paying Cyprus real estate or hospitality clients (custom portal overhaul or monthly AI reel + lead automation retainer). Upgrade €149 Starter Sprint buyers to full €1,490–€3,500 builds.',
      },
      {
        lane: '2. Google Business Profile & Local SEO (Fahim Bhai)',
        detail:
          'Publish new Cyprus client case studies and Google reviews on Google Business Profile & theitmechanics.com to capture organic local search.',
      },
      {
        lane: '3. ScholarBridge 1,000 Candidates → $1,000/mo MRR (Fahim Bhai)',
        detail:
          'Cross 1,000 candidates across Web & Android and convert 10% (100 students) onto the $10/month Pro plan for $1,000/mo recurring app revenue, plus publish student testimonials on theitmechanics.com.',
      },
      {
        lane: '4. LinkedIn Warm Retargeting & Commission Review (Manzar Bhai + Jarif)',
        detail:
          'Retarget all 45-day warm LinkedIn connections (agencies, educators, SMEs) with a direct Q1 website, CRM, or AI automation offer and review 45-day KPIs for long-term retainers.',
      },
    ],
  },
];

export const OFFER_LADDER: OfferTier[] = [
  {
    id: 'tier-free',
    step: 'Step 01 · Trojan Opener',
    name: 'Free AIM Custom Asset',
    price: '€0',
    turnaround: '10 min via AIM',
    audience: 'Cold Cyprus realtors & IG-first businesses',
    deliverables: [
      '1 custom 10-second AI property or product motion reel',
      'Or instant IG-to-Website live preview link via aim.theitmechanics.com',
      'Zero-pitch DM delivery with Nelaza Ltd or Sesula Kalamaki reference',
    ],
    upsellBridge: 'Once they reply "Thanks!", pivot into a 60-sec Loom speed & lead-capture audit.',
  },
  {
    id: 'tier-sprint',
    step: 'Step 02 · Low-Friction Entry',
    name: '€149 Starter Sprint',
    price: '€149',
    turnaround: '48-hour delivery',
    audience: 'Warm replies hesitant to commit €1,500+ upfront',
    deliverables: [
      '3 bespoke AI property/product reels formatted for IG Reels & TikTok',
      'Mobile speed & WhatsApp lead-capture audit + quick-fix implementation',
      '15-min roadmap session credited 100% toward a full build within 30 days',
    ],
    upsellBridge: 'Proves speed & ROI in 48h, making the €1,490+ portal upgrade an easy yes.',
    featured: true,
  },
  {
    id: 'tier-core',
    step: 'Step 03 · Core Build & Retainer',
    name: 'Custom Portal + AI Retainer',
    price: '€1,490–€3,500 + €450/mo',
    turnaround: '14–21 days launch',
    audience: 'Agencies, developers, clinics & scaling SMEs',
    deliverables: [
      'Full custom web platform or CRM (Nelaza Ltd / 4uEducation / Liotatis grade)',
      'Automated WhatsApp & CRM lead routing pipeline',
      'Optional €450/mo retainer: weekly AI listing reels, SEO & conversion tuning',
    ],
    upsellBridge: 'Turn every completed project into a named LinkedIn case study + referral ask.',
  },
];

export const AGENCY_LINKS: AgencyLink[] = [
  {
    id: 'link-main',
    category: 'Mother Ship Agency',
    title: 'TIM Main Hub',
    urlDisplay: 'https://theitmechanics.com',
    copyValue: 'https://theitmechanics.com',
  },
  {
    id: 'link-re',
    category: 'Pillar 01 · Primary Offer',
    title: 'TIM Real Estate',
    urlDisplay: 'https://realestate.theitmechanics.com',
    copyValue: 'https://realestate.theitmechanics.com',
    primary: true,
  },
  {
    id: 'link-aim',
    category: 'AI Reel & IG-to-Web Engine',
    title: 'AIM · AI Mechanics',
    urlDisplay: 'https://aim.theitmechanics.com',
    copyValue: 'https://aim.theitmechanics.com',
    primary: true,
  },
  {
    id: 'link-sb',
    category: 'Pillar 02 · Play Store Live',
    title: 'ScholarBridge App',
    urlDisplay: 'https://scholarbridge.jaarif.com',
    copyValue: 'https://scholarbridge.jaarif.com',
  },
  {
    id: 'link-cyprus',
    category: 'Cyprus Client Proof',
    title: 'Nelaza Ltd & Liotatis Lotier',
    urlDisplay: 'nelazaltd.com · liotatislotier.com',
    copyValue:
      'Live Cyprus Builds: https://nelazaltd.com (Real Estate) & https://liotatislotier.com (E-Commerce)',
  },
  {
    id: 'link-crm',
    category: 'CRM, Hospitality & Builds',
    title: '4uEducation · Sesula · AIM · D-Raw',
    urlDisplay: 'Full-stack CRM, Dining & IG-to-Web',
    copyValue:
      'Custom Systems by TIM (theitmechanics.com): 4uEducation Admissions CRM, Sesula Kalamaki Cyprus Dining, AIM (AI Mechanics) & D-Raw.',
  },
];

export const SCRIPT_TEMPLATES: ScriptTemplate[] = [
  {
    id: 'script-re',
    category: 'first-touch',
    label: 'Script A · Cyprus Real Estate Trojan DM',
    channel: 'IG / WhatsApp / LinkedIn',
    timingOrTrigger: 'Day 1 First Touch',
    body: "Hi [Name], love the [Property Name] listing on your page. Quick gift—our team at TIM (realestate.theitmechanics.com) turned two of your listing photos into a 10-second AI motion reel [attach video]. No strings attached, feel free to post it! We built Nelaza Ltd's property portal here in Cyprus—open to a quick 2-minute video audit on boosting your listing leads?",
  },
  {
    id: 'script-hosp',
    category: 'first-touch',
    label: 'Script B · Cyprus Hospitality & Retail IG-to-Web',
    channel: 'Instagram / WhatsApp',
    timingOrTrigger: 'Day 1 First Touch',
    body: 'Hi [Name], your Instagram feed for [Business Name] looks awesome. I noticed you do not have a fast direct-booking/order site linked yet—so we ran your IG through our AIM engine (aim.theitmechanics.com) and mocked up a live mobile storefront preview for you [attach link]. We built Sesula Kalamaki and Liotatis Lotier here in Cyprus. Want me to send over the 60-sec walkthrough?',
  },
  {
    id: 'script-li',
    category: 'first-touch',
    label: 'Script C · LinkedIn Warm Engagement DM',
    channel: 'LinkedIn',
    timingOrTrigger: 'Day 1 Warm Touch',
    body: "Hey [Name], appreciate you checking out my recent breakdown on [Nelaza / 4uEducation CRM / AI Automation]. Saw you're scaling [Their Company]—we build custom high-speed websites, B2B CRMs, and AI workflow engines under TIM (theitmechanics.com). Are you currently looking to upgrade your web platform or automate any manual lead pipelines this quarter?",
  },
  {
    id: 'script-sb',
    category: 'first-touch',
    label: 'Script D · ScholarBridge Community Drop',
    channel: 'FB Groups / Reddit / WhatsApp',
    timingOrTrigger: 'Daily SaaS Drop',
    body: 'Stop spending weeks manually digging through university faculty pages for funded MS/PhD scholarships. We just launched ScholarBridge on the Google Play Store—an AI app that matches your profile with funded scholarships & professors and tracks outreach in one place. Try it free on Web (https://scholarbridge.jaarif.com) or Android Play Store!',
  },
  {
    id: 'fu-day3',
    category: 'follow-up',
    label: 'Touch 2 · Day 3 Gentle Reel Bump',
    channel: 'Same Thread (IG / WA / LI)',
    timingOrTrigger: '72 Hours After Touch 1',
    body: 'Hey [Name], just floating this back up in case it got buried in message requests—did the 10-second motion reel for [Property/Brand] come through cleanly on your end? Happy to tweak the music or text overlay for free if you want to post it this week.',
  },
  {
    id: 'fu-day7',
    category: 'follow-up',
    label: 'Touch 3 · Day 7 60-Sec Loom Value Audit',
    channel: 'WhatsApp / LinkedIn / Email',
    timingOrTrigger: 'Day 7 (High-Intent Leads)',
    body: "Hi [Name], I took 60 seconds to record a quick screen audit of [Company]'s mobile listing speed and WhatsApp inquiry flow [Loom Link]. Found 2 quick fixes that usually lift buyer inquiries immediately—worth a 10-minute look on Thursday, or should I just send over the €149 Starter Sprint checklist?",
  },
  {
    id: 'fu-day14',
    category: 'follow-up',
    label: 'Touch 4 · Day 14 Polite Breakup',
    channel: 'Same Thread',
    timingOrTrigger: 'Day 14 Final Touch',
    body: "Hi [Name], totally understand you're slammed with viewings right now so I won't keep nudging. If you ever want fresh AI property reels or a faster portal like Nelaza Ltd's down the road, you can grab a €149 Starter Sprint slot anytime at realestate.theitmechanics.com. Wishing you a strong month!",
  },
  {
    id: 'obj-site',
    category: 'objection',
    label: 'Objection · "We already have a website / agency"',
    channel: 'Reply Playbook',
    timingOrTrigger: 'When prospect pushes back',
    body: 'Totally makes sense—most of our Cyprus clients already had a site before working with us. We do not ask you to rip anything down upfront; our €149 Starter Sprint plugs directly into your current Instagram and WhatsApp to turn static listings into motion reels and capture leads faster. Want to test it on 3 listings first?',
  },
  {
    id: 'obj-price',
    category: 'objection',
    label: 'Objection · "How much does a full site cost?"',
    channel: 'Reply Playbook',
    timingOrTrigger: 'Early pricing question',
    body: 'Full custom portals like Nelaza Ltd or Liotatis Lotier typically range from €1,490–€3,500 depending on CRM & listing integrations. If you want to test our speed with zero risk first, we offer a 48-hour €149 Starter Sprint (3 AI reels + conversion audit)—and we credit 100% of that €149 toward any full build.',
  },
  {
    id: 'obj-busy',
    category: 'objection',
    label: 'Objection · "Send me a proposal / busy right now"',
    channel: 'Reply Playbook',
    timingOrTrigger: 'Brush-off defense',
    body: 'Happy to keep it super light—no 20-page PDF needed. I will send a 2-minute Loom comparing your current inquiry flow against Nelaza Ltd plus our 3 options (€149 Sprint vs. Full Portal). Would Tuesday or Thursday morning work better for a quick 10-min recap?',
  },
];

export const INITIAL_SEED_LEADS: LeadRecord[] = [
  {
    id: 'lead-1',
    company: 'Limassol Prime Estates',
    contactName: 'Andreas K.',
    vertical: 'Cyprus Real Estate',
    channel: 'WhatsApp',
    stage: 'Call Booked',
    estimatedValueEur: 2200,
    lastTouchNote: 'Liked AIM villa reel + 60s Loom speed audit; 15-min call set.',
    updatedAt: 'Day 12',
  },
  {
    id: 'lead-2',
    company: 'Paphos Coastal Homes',
    contactName: 'Elena M.',
    vertical: 'Cyprus Real Estate',
    channel: 'Instagram',
    stage: 'Loom Audit',
    estimatedValueEur: 1490,
    lastTouchNote: 'Replied "Thanks!" to Trojan reel; Loom audit sent.',
    updatedAt: 'Day 11',
  },
  {
    id: 'lead-3',
    company: 'Nicosia Bistro & Bakery',
    contactName: 'Christos P.',
    vertical: 'Hospitality & Retail',
    channel: 'Instagram',
    stage: 'Warm Reply',
    estimatedValueEur: 149,
    lastTouchNote: 'Clicked AIM IG-to-Web preview link; asked about menu ordering.',
    updatedAt: 'Day 10',
  },
  {
    id: 'lead-4',
    company: 'Mediterranean Study Hub',
    contactName: 'Sophia R.',
    vertical: 'LinkedIn B2B',
    channel: 'LinkedIn',
    stage: 'DM Sent',
    estimatedValueEur: 1850,
    lastTouchNote: 'Commented on 4uEducation CRM breakdown; Touch 1 sent.',
    updatedAt: 'Day 12',
  },
];
