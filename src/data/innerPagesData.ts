import archivedPartnersRaw from './konfhub-archive/entity-2-partners.json';

export interface InnerCardItem {
  title: string;
  text: string;
  icon?: string;
}

export interface SubNavTab {
  label: string;
  href: string;
}

export const ATTEND_SUBNAV: SubNavTab[] = [
  { label: 'Overview', href: '/attend' },
  { label: 'Delegate', href: '/attend/delegate' },
  { label: 'Sponsor', href: '/attend/sponsor' },
  { label: 'Media Partner', href: '/attend/media-partner' },
  { label: 'Association Partner', href: '/attend/association-partner' },
];

export const AGENDA_SUBNAV: SubNavTab[] = [
  { label: 'Overview', href: '/agenda' },
  { label: 'The 2030 Vision', href: '/agenda/the-2030-vision' },
  { label: 'Agenda', href: '/agenda/agenda' },
  { label: 'Themes', href: '/agenda/themes' },
  { label: 'Call for Speakers', href: '/agenda/call-for-speakers' },
];

export const NETWORKING_SUBNAV: SubNavTab[] = [
  { label: 'Overview', href: '/networking' },
  { label: 'AI Matchmaking', href: '/networking/ai-matchmaking' },
  { label: 'Attendee App', href: '/networking/attendee-app' },
  { label: 'Photo Gallery', href: '/networking/photo-gallery' },
];

export const PARTNERS_SUBNAV: SubNavTab[] = [
  { label: 'Partners Hub', href: '/partners' },
  { label: 'Exhibition & Booths', href: '/exhibition' },
  { label: 'Commercial Standards', href: '/attend/sponsor' },
];

/* ================= ATTEND DATA (Verbatim from WAIS India 2027) ================= */

export const ATTEND_STATS = [
  { value: '300+', label: 'Qualified CXOs' },
  { value: '45+', label: 'Speakers & Panelists' },
  { value: '5', label: 'Content Pillars' },
  { value: '2 Days', label: 'Executive Conference' },
  { value: '46', label: 'Global Series Editions' },
];

export const ATTEND_VALUE_CARDS: InnerCardItem[] = [
  {
    title: 'Where AI Becomes the Operating Model',
    text: 'A two-day executive conference for 300+ CIOs, CTOs, Chief AI Officers, CDOs, CISOs, COOs, and enterprise transformation leaders turning AI pilots into governed, measurable enterprise performance.',
    icon: '/images/Attend/enterprise-ai-in-action.svg',
  },
  {
    title: 'The Complete Enterprise Buying Unit',
    text: 'Modern enterprise buying groups average 39 decision-makers (Foundry, 2026). Connect across technology leadership, enterprise architecture & data, operations & transformation, and risk, security & compliance.',
    icon: '/images/Attend/region-ai-decision-makers.svg',
  },
  {
    title: '5 Master Content Pillars & Business Value',
    text: 'Auditing the pre-AI operational baseline, expanded productivity KPIs, integration overheads, and governance frameworks to drive verified enterprise business value.',
    icon: '/images/Attend/insights-drive-transformation.svg',
  },
];

export const DELEGATE_GATEWAY_CARDS: InnerCardItem[] = [
  {
    title: '2-Day Plenary Access',
    text: 'Full access across 2 Days (20–21 April 2027) of opening keynotes, cross-functional panels, deployment case studies, and fireside dialogues.',
    icon: '/images/Attend/gateway/access-to-all-sessions.svg',
  },
  {
    title: 'Production Case Studies & ROI Insights',
    text: 'Examine real enterprise deployments on stage — including pre-AI baselines, workflow redesign trade-offs, and verified business outcomes.',
    icon: '/images/Attend/gateway/high-value-networking.svg',
  },
  {
    title: 'Executive Networking Lounges',
    text: 'Dedicated VIP lounges and structured networking environments reserved for invited enterprise CXOs and transformation heads.',
    icon: '/images/Attend/gateway/enterprise-ai-showcases.svg',
  },
  {
    title: 'Target Audience Qualification',
    text: 'Curated exclusively for CIOs, CAIOs, CTOs, CDOs, CISOs, COOs, and Transformation Heads holding an active mandate to deploy enterprise AI.',
    icon: '/images/Attend/gateway/speaker-materials-and-insights.svg',
  },
  {
    title: 'Curated Executive Roundtables',
    text: 'Opportunity to join closed-door, 15-CXO peer roundtables examining pilot-to-production architecture, data sovereignty, and agentic governance.',
    icon: '/images/Attend/gateway/curated-roundtable-discussions.svg',
  },
  {
    title: 'Pre-Scheduled 1-on-1 Meetings',
    text: 'Algorithmic AI matchmaking connecting enterprise buyers with vetted solution providers in focused 20-minute meetings.',
    icon: '/images/Attend/gateway/networking-lunch-and-business-meetings.svg',
  },
  {
    title: 'Exhibition Arena Access',
    text: 'Explore standardized 9 sqm and 12 sqm enterprise technology showcases demonstrating production-ready platforms.',
    icon: '/images/Attend/gateway/exclusive-vip-networking-experiences.svg',
  },
  {
    title: 'Unbundled Data Privacy Control',
    text: 'Mandatory separate unbundled consent checkboxes for name/title and contact details — delegate contact details are shared only where consented.',
    icon: '/images/Attend/gateway/event-platform-access.svg',
  },
];

export const SPONSOR_BENEFITS_LIST: InnerCardItem[] = [
  {
    title: 'Brand Visibility at Scale',
    text: 'Amplify your presence across the venue, website, event app, digital screens, campaigns and attendee communications.',
    icon: '/images/Attend/sponsor/brand-visibility-at-scale.webp',
  },
  {
    title: 'Qualified Lead Generation',
    text: 'Connect directly with pre-qualified enterprise buyers, stakeholders, investors and AI decision-makers.',
    icon: '/images/Attend/sponsor/qualified-lead-generation.webp',
  },
  {
    title: 'Product Showcase Floor',
    text: 'Demonstrate platforms and innovations live to enterprise leaders seeking transformative technologies.',
    icon: '/images/Attend/sponsor/product-showcase-floor.webp',
  },
  {
    title: 'Speaking Opportunities',
    text: 'Position your organisation as a thought leader through keynotes, panels and strategic conversations.',
    icon: '/images/Attend/sponsor/speaking-opportunities.webp',
  },
  {
    title: '1:1 Hosted Meetings',
    text: 'Engage in curated business meetings aligned to your ideal customer profile and business objectives.',
    icon: '/images/Attend/sponsor/hosted-meetings.webp',
  },
  {
    title: 'Exclusive Sponsorship Branding',
    text: "Align your brand with one of India's premier AI platforms through customised visibility.",
    icon: '/images/Attend/sponsor/exclusive-sponsorship-branding.webp',
  },
  {
    title: 'Other Engagement Opportunities',
    text: 'Position your brand at the centre of high-value networking and engagement opportunities.',
    icon: '/images/Attend/sponsor/networking-lunch-branding.webp',
  },
  {
    title: 'Post-Event Lead Report',
    text: 'Receive detailed post-event insights including engagement, interactions and performance metrics.',
    icon: '/images/Attend/sponsor/post-event-lead-report.webp',
  },
];

export const MEDIA_BENEFITS: InnerCardItem[] = [
  {
    title: 'Press Credentials & Plenary Access',
    text: 'Full media accreditation across both days of main-stage keynotes, panels, deployment case studies, and fireside dialogues.',
    icon: '/images/Attend/media/full-event-access.webp',
  },
  {
    title: 'Executive Interview Room Access',
    text: 'Dedicated press workspace and private interview rooms for 1-on-1 briefings with CIOs, CAIOs, CTOs, and global speakers.',
    icon: '/images/Attend/media/dedicated-media-facilities.webp',
  },
  {
    title: 'Editorial Distribution & Amplification',
    text: 'Syndicate official research citations, India Series launch announcements, and enterprise AI insights to your readership.',
    icon: '/images/Attend/media/speaker-interview-access.webp',
  },
  {
    title: 'Official Press & Research Kit',
    text: 'Receive embargoed releases, speaker biographies, and verified research briefs ahead of Mumbai Edition 1.',
    icon: '/images/Attend/media/official-media-kit.webp',
  },
  {
    title: 'Brand & Media Recognition',
    text: 'Featured placement in the Supporting Media & Association Alliances showcase across the website and venue.',
    icon: '/images/Attend/media/amplified-media-visibility.webp',
  },
  {
    title: 'India Series Launch Coverage',
    text: 'First-mover editorial access to Edition 1 of the World AI Show Series in India ahead of the regional chapters and Q4 Finale.',
    icon: '/images/Attend/media/brand-and-media-recognition.webp',
  },
  {
    title: 'Exclusive Story Opportunities',
    text: 'Capture real deployment baselines, productivity KPIs, and operational transformation stories directly from enterprise leaders.',
    icon: '/images/Attend/media/exclusive-story-opportunities.webp',
  },
  {
    title: 'Executive Networking Access',
    text: 'Connect directly with 300+ qualified CXOs and 45+ speakers and panellists in Mumbai.',
    icon: '/images/Attend/media/networking-access.webp',
  },
];

export const ASSOCIATION_BENEFITS: InnerCardItem[] = [
  {
    title: 'Industry Councils & Trade Chambers',
    text: 'Official alliance recognition for industry councils, trade chambers, and professional AI bodies across the India Series.',
    icon: '/images/Attend/partner/co-branding-opportunities.webp',
  },
  {
    title: 'Member Qualification Pathway',
    text: 'Priority nomination pathway for senior enterprise CIO, CAIO, CTO, CDO, CISO, and COO members to apply for Delegate Passes.',
    icon: '/images/Attend/partner/complimentary-delegate-passes.webp',
  },
  {
    title: 'Co-Branded Ecosystem Outreach',
    text: 'Joint executive communications, thought-leadership briefings, and visibility across the World AI Show Series in India.',
    icon: '/images/Attend/partner/joint-marketing-campaigns.webp',
  },
  {
    title: 'Digital & Social Amplification',
    text: "Collaborative promotion across Trescon's global executive network and official World AI Show channels.",
    icon: '/images/Attend/partner/social-media-amplification.webp',
  },
  {
    title: 'Steering & Speaker Nominations',
    text: 'Nominate qualified enterprise practitioners with live production evidence for main-stage panels and roundtables.',
    icon: '/images/Attend/partner/speaking-opportunities.webp',
  },
  {
    title: 'VIP Networking Access',
    text: 'Connect association leadership with 300+ qualified enterprise CXOs and technology pioneers in Mumbai.',
    icon: '/images/Attend/partner/networking-access.webp',
  },
  {
    title: 'Post-Conference Playbook',
    text: 'Share post-event executive synthesis and operational frameworks from the 5 Content Pillars with your members.',
    icon: '/images/Attend/partner/access-to-post-event-insights.webp',
  },
  {
    title: 'Year-Round India Series Alliance',
    text: 'Extend collaboration from Edition 1 in Mumbai across the Q2–Q3 Regional Chapters to the Q4 Series Finale.',
    icon: '/images/Attend/partner/long-term-partnership-opportunities.webp',
  },
];

/* ================= AGENDA DATA (Verbatim from WAIS India 2027) ================= */

export const AGENDA_FORMATS = [
  {
    title: 'Plenary Keynotes & Panels',
    text: 'CIOs, CAIOs, CTOs, CDOs, CISOs, and COOs dissecting what changes between AI pilot and production, the AI-ready enterprise stack, and accountable agentic autonomy.',
    image: '/images/agenda/Mumbai-panel-discussion.jpg',
  },
  {
    title: '30-Minute Partner Thought Leadership',
    text: 'Dedicated 30-minute standalone main-stage sessions examining production architectures, enterprise workflow redesign, and verified business outcomes.',
    image: '/images/agenda/Mumbai-keynotes.jpg',
  },
  {
    title: 'Closed-Door Executive Roundtables',
    text: 'Curated 15-CXO closed-door boardroom discussions operating under the Chatham House Rule alongside live production deployment case studies.',
    image: '/images/agenda/round-table.jpeg',
  },
];

export const INDIA_SERIES_ROADMAP: InnerCardItem[] = [
  {
    title: 'Edition 1: The Enterprise Edition (Mumbai)',
    text: '20–21 April 2027 · 2 Days. The official launch of the World AI Show Series in India, convening 300+ qualified CXOs.',
    icon: '/images/agenda/Enterprise.webp',
  },
  {
    title: 'Regional Chapters (Q2–Q3)',
    text: "Continuing the executive dialogue across India's priority technology and enterprise corridors throughout Q2 and Q3.",
    icon: '/images/agenda/Growing-dig.webp',
  },
  {
    title: 'Series Finale (Q4)',
    text: "Culminating in the 2027 World AI Show India Series Finale in Q4, uniting the country's complete enterprise AI leadership.",
    icon: '/images/agenda/Investment-innovation.webp',
  },
];

export const VISION_CARDS = [
  {
    title: 'Measuring Business Value & ROI',
    text: 'Moving beyond isolated proofs of concept to track expanded operational productivity KPIs, workflow transformation, and verified business outcomes at board level.',
  },
  {
    title: 'The India Series Trajectory',
    text: 'Edition 1: The Enterprise Edition (Mumbai) → Regional Chapters (Q2–Q3) → Series Finale (Q4). Mumbai serves as the official launch of the World AI Show Series in India, establishing a year-long executive roadmap that connects enterprise operational reality with verified boardroom outcomes.',
  },
];

export interface EnterpriseAgendaSession {
  id: number;
  dayKey: string;
  dayLabel: string;
  startTime: string;
  endTime: string;
  title: string;
  typeTitle: string;
  location: string;
  description: string;
  trackId: string;
  trackTitle: string;
}

export const AGENDA_DAY_TABS = [
  {
    key: '2027-04-20',
    dayNumber: 'Day 1',
    dateFormatted: 'Tuesday, 20 April 2027',
    shortDate: '20 April 2027',
    theme: 'Enterprise Execution',
    subtheme: 'Plenary Keynotes, Cross-Functional Panels & CXO Boardrooms',
    headLabel: 'DAY 1 — TUESDAY, 20 APRIL 2027: ENTERPRISE EXECUTION',
  },
  {
    key: '2027-04-21',
    dayNumber: 'Day 2',
    dateFormatted: 'Wednesday, 21 April 2027',
    shortDate: '21 April 2027',
    theme: 'Strategy to Scale',
    subtheme: 'Technical Case Studies, Architecture Debates & Working Groups',
    headLabel: 'DAY 2 — WEDNESDAY, 21 APRIL 2027: STRATEGY TO SCALE',
  },
];

export const ENTERPRISE_SCHEDULE: EnterpriseAgendaSession[] = [
  // Day 1 — Tuesday 20 April 2027: Enterprise Execution
  {
    id: 101,
    dayKey: '2027-04-20',
    dayLabel: 'Tuesday 20 April 2027: Enterprise Execution',
    startTime: '09:30',
    endTime: '10:00',
    title: 'Registration & Exhibition Networking',
    typeTitle: 'Networking',
    location: 'Exhibition Arena & Registration Concourse',
    description: 'Executive badge collection, morning refreshments, and exhibition floor exploration.',
    trackId: 'main',
    trackTitle: 'Main Plenary Stage',
  },
  {
    id: 102,
    dayKey: '2027-04-20',
    dayLabel: 'Tuesday 20 April 2027: Enterprise Execution',
    startTime: '10:00',
    endTime: '10:25',
    title: "India's Government AI Agenda: From National Priorities to Public-Service Delivery",
    typeTitle: 'Keynote',
    location: 'Main Plenary Stage',
    description:
      'An opening perspective on how AI is being approached across government, including national priorities, public-service and administrative applications, and the foundations for responsible deployment.',
    trackId: 'main',
    trackTitle: 'Main Plenary Stage',
  },
  {
    id: 103,
    dayKey: '2027-04-20',
    dayLabel: 'Tuesday 20 April 2027: Enterprise Execution',
    startTime: '10:25',
    endTime: '11:00',
    title: 'What Changes Between AI Pilot and Production?',
    typeTitle: 'Panel',
    location: 'Main Plenary Stage',
    description:
      'Continuous integration, latency, exception handling and human-in-the-loop workflows when scaling from sandbox to core organisational operations.',
    trackId: 'main',
    trackTitle: 'Main Plenary Stage',
  },
  {
    id: 104,
    dayKey: '2027-04-20',
    dayLabel: 'Tuesday 20 April 2027: Enterprise Execution',
    startTime: '11:00',
    endTime: '11:30',
    title: 'Evaluating enterprise AI: accuracy, reliability and performance beyond the demo.',
    typeTitle: 'Industry Insight',
    location: 'Main Plenary Stage',
    description: 'Industry Insight session supported by an event partner.',
    trackId: 'main',
    trackTitle: 'Main Plenary Stage',
  },
  {
    id: 105,
    dayKey: '2027-04-20',
    dayLabel: 'Tuesday 20 April 2027: Enterprise Execution',
    startTime: '11:30',
    endTime: '13:00',
    title: 'Executive Roundtable 1',
    typeTitle: 'Executive Roundtable',
    location: 'VIP Boardroom 1 · Closed-Door',
    description:
      'A moderated discussion with senior technology leaders. Theme and discussion focus to be announced. Closed-door executive roundtable.',
    trackId: 'boardroom',
    trackTitle: 'Closed-Door CXO Boardrooms',
  },
  {
    id: 106,
    dayKey: '2027-04-20',
    dayLabel: 'Tuesday 20 April 2027: Enterprise Execution',
    startTime: '11:30',
    endTime: '12:15',
    title: 'Productivity is not transformation: redesigning work around AI',
    typeTitle: 'Fireside',
    location: 'Main Plenary Stage',
    description:
      'Why end-to-end workflow redesign and operating-model ownership separate enterprise value creators from incremental productivity pilots.',
    trackId: 'main',
    trackTitle: 'Main Plenary Stage',
  },
  {
    id: 107,
    dayKey: '2027-04-20',
    dayLabel: 'Tuesday 20 April 2027: Enterprise Execution',
    startTime: '12:15',
    endTime: '12:45',
    title: 'Making institutional knowledge AI-ready: search, context and retrieval.',
    typeTitle: 'Industry Insight',
    location: 'Main Plenary Stage',
    description: 'Industry Insight session supported by an event partner.',
    trackId: 'main',
    trackTitle: 'Main Plenary Stage',
  },
  {
    id: 108,
    dayKey: '2027-04-20',
    dayLabel: 'Tuesday 20 April 2027: Enterprise Execution',
    startTime: '12:45',
    endTime: '13:15',
    title: 'Deployment Case Study: One Use Case, One Outcome',
    typeTitle: 'Case Study',
    location: 'Main Plenary Stage',
    description:
      'Deep-dive audit of a single production AI deployment: original baseline, architecture trade-offs, exception handling and verified outcomes.',
    trackId: 'main',
    trackTitle: 'Main Plenary Stage',
  },
  {
    id: 109,
    dayKey: '2027-04-20',
    dayLabel: 'Tuesday 20 April 2027: Enterprise Execution',
    startTime: '13:15',
    endTime: '14:15',
    title: 'Lunch & Networking',
    typeTitle: 'Networking',
    location: 'Exhibition Arena & Dining Concourse',
    description: 'Executive lunch and peer-to-peer networking across the exhibition showcase.',
    trackId: 'main',
    trackTitle: 'Main Plenary Stage',
  },
  {
    id: 110,
    dayKey: '2027-04-20',
    dayLabel: 'Tuesday 20 April 2027: Enterprise Execution',
    startTime: '14:15',
    endTime: '14:45',
    title: 'The economics of AI inference: balancing performance, latency and cost.',
    typeTitle: 'Industry Insight',
    location: 'Main Plenary Stage',
    description: 'Industry Insight session supported by an event partner.',
    trackId: 'main',
    trackTitle: 'Main Plenary Stage',
  },
  {
    id: 111,
    dayKey: '2027-04-20',
    dayLabel: 'Tuesday 20 April 2027: Enterprise Execution',
    startTime: '14:45',
    endTime: '15:30',
    title: 'Government & Enterprise AI: From Public Priorities to Scalable Impact',
    typeTitle: 'Panel',
    location: 'Main Plenary Stage',
    description:
      'How AI is being applied across government and enterprise environments, and the implementation questions around data readiness, infrastructure, sovereignty, procurement, governance and public-private collaboration.',
    trackId: 'main',
    trackTitle: 'Main Plenary Stage',
  },
  {
    id: 112,
    dayKey: '2027-04-20',
    dayLabel: 'Tuesday 20 April 2027: Enterprise Execution',
    startTime: '15:30',
    endTime: '17:00',
    title: 'Executive Roundtable 2',
    typeTitle: 'Executive Roundtable',
    location: 'VIP Boardroom 2 · Closed-Door',
    description:
      'A moderated discussion with senior technology leaders. Theme and discussion focus to be announced. Closed-door executive roundtable.',
    trackId: 'boardroom',
    trackTitle: 'Closed-Door CXO Boardrooms',
  },
  {
    id: 113,
    dayKey: '2027-04-20',
    dayLabel: 'Tuesday 20 April 2027: Enterprise Execution',
    startTime: '15:30',
    endTime: '16:00',
    title: 'Exhibition Networking Break',
    typeTitle: 'Networking',
    location: 'Exhibition Arena',
    description: 'Main-stage programme break for exhibition visits, refreshments and informal networking.',
    trackId: 'main',
    trackTitle: 'Main Plenary Stage',
  },
  {
    id: 114,
    dayKey: '2027-04-20',
    dayLabel: 'Tuesday 20 April 2027: Enterprise Execution',
    startTime: '16:00',
    endTime: '16:45',
    title: 'Agentic AI in the Enterprise - Where Should Autonomy Act?',
    typeTitle: 'Panel',
    location: 'Main Plenary Stage',
    description:
      'Agent identity, tool permissions, approval gates, auditability and failure containment when deploying multi-step agents.',
    trackId: 'main',
    trackTitle: 'Main Plenary Stage',
  },
  {
    id: 115,
    dayKey: '2027-04-20',
    dayLabel: 'Tuesday 20 April 2027: Enterprise Execution',
    startTime: '16:45',
    endTime: '17:15',
    title: 'Building the Intelligent Enterprise',
    typeTitle: 'Keynote',
    location: 'Main Plenary Stage',
    description:
      'Executive perspective on aligning leadership priorities, technology architecture and workforce transformation.',
    trackId: 'main',
    trackTitle: 'Main Plenary Stage',
  },
  {
    id: 116,
    dayKey: '2027-04-20',
    dayLabel: 'Tuesday 20 April 2027: Enterprise Execution',
    startTime: '17:15',
    endTime: '17:35',
    title: 'Audience Reset Segment',
    typeTitle: 'Special Feature',
    location: 'Main Plenary Stage',
    description: 'High-energy interactive plenary reset concluding Day 1 prior to evening executive networking.',
    trackId: 'main',
    trackTitle: 'Main Plenary Stage',
  },

  // Day 2 — Wednesday 21 April 2027: Strategy to Scale
  {
    id: 201,
    dayKey: '2027-04-21',
    dayLabel: 'Wednesday 21 April 2027: Strategy to Scale',
    startTime: '09:30',
    endTime: '10:00',
    title: 'The Next Frontier of Government & Enterprise AI',
    typeTitle: 'Keynote',
    location: 'Main Plenary Stage',
    description:
      'Opening Day 2 with a strategic synthesis of AI scale decisions, outcome ownership and cross-functional governance across public and private-sector environments.',
    trackId: 'main',
    trackTitle: 'Main Plenary Stage',
  },
  {
    id: 202,
    dayKey: '2027-04-21',
    dayLabel: 'Wednesday 21 April 2027: Strategy to Scale',
    startTime: '10:00',
    endTime: '10:45',
    title: 'Building a Repeatable AI Delivery Model',
    typeTitle: 'Dialogue',
    location: 'Main Plenary Stage',
    description:
      'Establishing reusable platform foundations, risk tiering and cross-functional delivery teams that turn one-off successes into repeatable execution.',
    trackId: 'main',
    trackTitle: 'Main Plenary Stage',
  },
  {
    id: 203,
    dayKey: '2027-04-21',
    dayLabel: 'Wednesday 21 April 2027: Strategy to Scale',
    startTime: '10:45',
    endTime: '11:15',
    title: 'Coffee & Exhibition Networking',
    typeTitle: 'Networking',
    location: 'Exhibition Arena & Registration Concourse',
    description: 'Refreshments, exhibition exploration and informal peer networking.',
    trackId: 'main',
    trackTitle: 'Main Plenary Stage',
  },
  {
    id: 204,
    dayKey: '2027-04-21',
    dayLabel: 'Wednesday 21 April 2027: Strategy to Scale',
    startTime: '11:15',
    endTime: '12:00',
    title: 'Interactive AI Workshop: What Should Leaders Measure?',
    typeTitle: 'Interactive Workshop',
    location: 'Main Plenary Stage',
    description:
      'An interactive session using hypothetical, real-world AI scenarios to examine baseline performance, realised benefits, total costs and risks. Participants will explore what evidence leaders need to determine whether an AI initiative is ready to scale, requires redesign or should be reconsidered.',
    trackId: 'main',
    trackTitle: 'Main Plenary Stage',
  },
  {
    id: 205,
    dayKey: '2027-04-21',
    dayLabel: 'Wednesday 21 April 2027: Strategy to Scale',
    startTime: '12:00',
    endTime: '12:30',
    title: 'Keeping AI reliable after launch: monitoring quality, drift and performance.',
    typeTitle: 'Industry Insight',
    location: 'Main Plenary Stage',
    description: 'Industry Insight session supported by an event partner.',
    trackId: 'main',
    trackTitle: 'Main Plenary Stage',
  },
  {
    id: 206,
    dayKey: '2027-04-21',
    dayLabel: 'Wednesday 21 April 2027: Strategy to Scale',
    startTime: '12:30',
    endTime: '13:15',
    title: 'Redesigning the AI Operating Model - People & Roles',
    typeTitle: 'Panel',
    location: 'Main Plenary Stage',
    description:
      'Workforce restructuring, human-AI handoffs, decision rights and accountability across technology, operations and risk.',
    trackId: 'main',
    trackTitle: 'Main Plenary Stage',
  },
  {
    id: 207,
    dayKey: '2027-04-21',
    dayLabel: 'Wednesday 21 April 2027: Strategy to Scale',
    startTime: '13:15',
    endTime: '13:30',
    title: 'Closing: The Government & Enterprise AI Playbook',
    typeTitle: 'Closing Synthesis',
    location: 'Main Plenary Stage',
    description:
      'Distilling key decisions and takeaways from the edition, connecting public value with enterprise execution.',
    trackId: 'main',
    trackTitle: 'Main Plenary Stage',
  },
];

/* ================= FULL 28 PAST SPEAKERS (Verbatim from WAIS India 2027) ================= */

export interface FullSpeakerItem {
  id: string;
  name: string;
  designation: string;
  company: string;
  image: string;
  initials: string;
}

export const ALL_PAST_SPEAKERS: FullSpeakerItem[] = [
  {
    id: 'sumnesh-joshi',
    name: 'Sumnesh Joshi',
    designation: 'Deputy Director General, Ministry of Communication',
    company: 'Government of India',
    image: '/images/speakers/brandbook-cutouts/Sumnesh-Joshi.png',
    initials: 'SJ',
  },
  {
    id: 'ashwini-tewari',
    name: 'Ashwini Tewari',
    designation: 'Managing Director',
    company: 'State Bank of India',
    image: '/images/speakers/brandbook-cutouts/Ashwini.png',
    initials: 'AT',
  },
  {
    id: 'cp-gurnani',
    name: 'CP Gurnani',
    designation: 'Co-Founder & Executive Vice Chairman',
    company: 'AIonOS',
    image: '/images/speakers/brandbook-cutouts/Chander-Prakash.png',
    initials: 'CG',
  },
  {
    id: 'tapan-singhel',
    name: 'Tapan Singhel',
    designation: 'MD & CEO',
    company: 'Bajaj Allianz General Insurance',
    image: '/images/speakers/brandbook-cutouts/Tapan-Singhel.png',
    initials: 'TS',
  },
  {
    id: 'kirti-patil',
    name: 'Kirti Patil',
    designation: 'Chief Technology Officer',
    company: 'Kotak Mahindra Life Insurance Company Limited',
    image: '/images/speakers/brandbook-cutouts/Kirti-Patil.png',
    initials: 'KP',
  },
  {
    id: 'saumer-kumar-phukan',
    name: 'Saumer Kumar Phukan',
    designation: 'Director, Head of Customer & Partner Engineering',
    company: 'Intel India',
    image: '/images/speakers/brandbook-cutouts/Saumer.png',
    initials: 'SP',
  },
  {
    id: 'shruti-kashyap',
    name: 'Shruti Kashyap',
    designation: 'Chief Information Officer',
    company: 'Hindustan Unilever',
    image: '/images/speakers/brandbook-cutouts/Shruti-Kshyap.png',
    initials: 'SK',
  },
  {
    id: 'sangeeta-roy',
    name: 'Sangeeta Roy',
    designation: 'Director, Software & Services Partner Business, Sales & Marketing Group',
    company: 'Intel India',
    image: '/images/speakers/brandbook-cutouts/Sangeeta-Roy.png',
    initials: 'SR',
  },
  {
    id: 'sanjay-mohan',
    name: 'Sanjay Mohan',
    designation: 'Group Chief Technology Officer',
    company: 'MakeMyTrip',
    image: '/images/speakers/brandbook-cutouts/SANJAY-MOHAN.png',
    initials: 'SM',
  },
  {
    id: 'krishnan-venkateswaran',
    name: 'Krishnan Venkateswaran',
    designation: 'Chief Digital & Information Officer',
    company: 'Titan Company Limited',
    image: '/images/speakers/brandbook-cutouts/KRISHNAN-VENKATESWARAN.png',
    initials: 'KV',
  },
  {
    id: 'vikram-chauhan',
    name: 'Vikram Chauhan',
    designation: 'Director & Head of Enterprise & Government Business',
    company: 'Intel India',
    image: '/images/speakers/brandbook-cutouts/Vikram-Chauhan.png',
    initials: 'VC',
  },
  {
    id: 'abhinav-srivastava',
    name: 'Abhinav Srivastava',
    designation: 'Chief Information Officer & Head of IT Shared Services',
    company: 'Daimler India Commercial Vehicles Pvt. Ltd. (DICV)',
    image: '/images/speakers/brandbook-cutouts/Abhinav-Srivastava.png',
    initials: 'AS',
  },
  {
    id: 'golok-kumar-simli',
    name: 'Golok Kumar Simli',
    designation: 'Principal Advisor and Chief Technology Officer',
    company: 'Ministry of External Affairs, India',
    image: '/images/speakers/brandbook-cutouts/Golok-Kumar-Simli.png',
    initials: 'GS',
  },
  {
    id: 'suhail-ghai',
    name: 'Suhail Ghai',
    designation: 'Chief Digital & Information Officer',
    company: 'Max Life Insurance',
    image: '/images/speakers/brandbook-cutouts/Suhail-Ghai.png',
    initials: 'SG',
  },
  {
    id: 'harshavardhan-chauhaan',
    name: 'Harshavardhan Chauhaan',
    designation: 'VP, Chief Marketing & Omnichannel Officer',
    company: 'Spencer’s Retail & Nature’s Basket',
    image: '/images/speakers/brandbook-cutouts/Harshavardhan-Chauhaan.png',
    initials: 'HC',
  },
  {
    id: 'ajay-nambiar',
    name: 'Ajay Nambiar',
    designation: 'Chief Operating Officer at PYP; Chief Service Officer',
    company: 'M3M India Pvt Ltd',
    image: '/images/speakers/brandbook-cutouts/Ajay-Nambiar.png',
    initials: 'AN',
  },
  {
    id: 'nordin-abdullah',
    name: 'Nordin Abdullah',
    designation: 'Co-Founder',
    company: 'News Desk Asia',
    image: '/images/speakers/brandbook-cutouts/Nordin Abdullah.png',
    initials: 'NA',
  },
  {
    id: 'fabian-bigar',
    name: 'Fabian Bigar',
    designation: 'Secretary General',
    company: 'Ministry of Digital Malaysia',
    image: '/images/speakers/brandbook-cutouts/Fabian Bigar.png',
    initials: 'FB',
  },
  {
    id: 'sahaj-kothari',
    name: 'Sahaj Kothari',
    designation: 'Partner',
    company: 'Capzara Capital',
    image: '/images/speakers/brandbook-cutouts/Sahaj Kothari.png',
    initials: 'SK',
  },
  {
    id: 'sr-jamie-tan',
    name: 'Sr Jamie Tan',
    designation: 'Managing Director',
    company: 'JLL Appraisal & Property Services Sdn Bhd',
    image: '/images/speakers/brandbook-cutouts/Sr Jamie Tan.png',
    initials: 'JT',
  },
  {
    id: 'pratikno',
    name: 'H.E. Prof. Dr. Pratikno',
    designation: 'Coordinating Minister of Human Development and Culture',
    company: 'Republic of Indonesia',
    image: '/images/speakers/brandbook-cutouts/H.E. Prof. Dr. Pratikno.png',
    initials: 'PP',
  },
  {
    id: 'vivi-yulaswati',
    name: 'Vivi Yulaswati',
    designation: 'Deputy for Economic Affairs and Digital Transformation',
    company: 'BAPPENAS',
    image: '/images/speakers/brandbook-cutouts/Vivi Yulaswati.png',
    initials: 'VY',
  },
  {
    id: 'muhammad-neil-el-himam',
    name: 'Muhammad Neil El Himam',
    designation: 'Deputy for Digital and Technology Creativity',
    company: 'Ministry of Creative Economy/Creative Economy Agency (EKRAF) of the Republic of Indonesia',
    image: '/images/speakers/brandbook-cutouts/Muhammad Neil El Himam.png',
    initials: 'MH',
  },
  {
    id: 'hammam-riza',
    name: 'Prof. Hammam Riza',
    designation: 'President',
    company: 'KORIKA - Collaborative Research and Industrial Innovation in AI',
    image: '/images/speakers/brandbook-cutouts/Prof. Hammam Riza.png',
    initials: 'HR',
  },
  {
    id: 'dr-eesa-bastaki',
    name: 'Dr. Eesa Bastaki',
    designation: 'President',
    company: 'University of Dubai, UAE',
    image: '/images/speakers/brandbook-cutouts/Dr-Eesa-Bastaki.png',
    initials: 'EB',
  },
  {
    id: 'dr-omar-hatamleh',
    name: 'Dr. Omar Hatamleh',
    designation: 'Chief Advisor, Artificial Intelligence & Innovation',
    company: 'NASA - Goddard Space Flight Center, USA',
    image: '/images/speakers/brandbook-cutouts/Dr-Omar-Hatamleh.png',
    initials: 'OH',
  },
  {
    id: 'dr-ramadan-alblooshi',
    name: 'Dr. Ramadan Alblooshi',
    designation: 'Senior Advisor to the Director General',
    company: 'Dubai Health Authority, UAE',
    image: '/images/speakers/brandbook-cutouts/DR.-RAMADAN-ALBLOOSHI.png',
    initials: 'RA',
  },
  {
    id: 'salwa-al-blushi',
    name: 'Salwa Al Blushi',
    designation: 'Head of Digital Standards and Operations',
    company: 'MOHAP, UAE',
    image: '/images/speakers/brandbook-cutouts/Mrs.-Salwa-Al-Blushi.png',
    initials: 'SB',
  },
];

/* ================= PARTNERS & EXHIBITION DATA ================= */

export interface PartnerLogoItem {
  name: string;
  logo: string;
}

export const INDIA_PAST_SPONSORS_FULL: PartnerLogoItem[] = [
  { name: 'Google Cloud', logo: '/images/sponsors/india-past/google-cloud.webp' },
  { name: 'Dell Technologies & Intel', logo: '/images/sponsors/india-past/Dell-Technologies-Intel.png' },
  { name: 'Hewlett Packard Enterprise', logo: '/images/sponsors/india-past/hewlett-packard.webp' },
  { name: 'HCLTech', logo: '/images/sponsors/india-past/hcl.webp' },
  { name: 'Happiest Minds', logo: '/images/sponsors/india-past/happiest-minds.webp' },
  { name: 'KPMG', logo: '/images/sponsors/india-past/kpmg.webp' },
  { name: 'SAP', logo: '/images/sponsors/india-past/sap.webp' },
  { name: 'Oracle', logo: '/images/sponsors/india-past/oracle.webp' },
  { name: 'Cisco', logo: '/images/sponsors/india-past/cisco.webp' },
  { name: 'Snowflake', logo: '/images/sponsors/india-past/Snowflake.webp' },
  { name: 'UiPath', logo: '/images/sponsors/india-past/ui-path.webp' },
  { name: 'Automation Anywhere', logo: '/images/sponsors/india-past/automation-anywhere.webp' },
  { name: 'AutomationEdge', logo: '/images/sponsors/india-past/automation-edge.webp' },
  { name: 'eClerx', logo: '/images/sponsors/india-past/eclerx.webp' },
  { name: 'Searce', logo: '/images/sponsors/india-past/Searce.webp' },
  { name: 'Soroco', logo: '/images/sponsors/india-past/Soroco-Logo.webp' },
  { name: 'Vernacular.ai', logo: '/images/sponsors/india-past/vernacular-ai.webp' },
  { name: 'AspireNxt', logo: '/images/sponsors/india-past/AspireNxt.webp' },
  { name: 'Data Semantics', logo: '/images/sponsors/india-past/data-semantics.webp' },
  { name: 'Dataiku', logo: '/images/sponsors/india-past/DataIku.webp' },
  { name: 'Denodo', logo: '/images/sponsors/india-past/Denodo.webp' },
  { name: 'DDN Storage', logo: '/images/sponsors/india-past/ddn.webp' },
  { name: 'ManageEngine', logo: '/images/sponsors/india-past/manage-engine.webp' },
  { name: 'VMware', logo: '/images/sponsors/india-past/vmware.webp' },
  { name: 'Check Point', logo: '/images/sponsors/india-past/check-point.webp' },
  { name: 'Darktrace', logo: '/images/sponsors/india-past/darktrace.webp' },
  { name: 'SAS', logo: '/images/sponsors/india-past/sas.webp' },
  { name: 'Genesys', logo: '/images/sponsors/india-past/Genesys-Logo.webp' },
  { name: 'Avaya', logo: '/images/sponsors/india-past/avaya.webp' },
  { name: 'Alteryx', logo: '/images/sponsors/india-past/Alteryx.webp' },
  { name: 'AntWorks', logo: '/images/sponsors/india-past/Antworks.webp' },
  { name: 'Amazon & Trianz', logo: '/images/sponsors/india-past/amazon-trianz.webp' },
  { name: 'Thales', logo: '/images/sponsors/india-past/thales.webp' },
  { name: 'Trend Micro', logo: '/images/sponsors/india-past/trend-micro.webp' },
  { name: 'SonicWall', logo: '/images/sponsors/india-past/sonicwall.webp' },
  { name: 'Xerox', logo: '/images/sponsors/india-past/xerox.webp' },
];

export const INDIA_GOVERNMENT_PARTNERS: PartnerLogoItem[] = [
  { name: 'Ministry of Electronics & IT (MeitY)', logo: '/images/sponsors/governments/meit.webp' },
  { name: 'NITI Aayog', logo: '/images/sponsors/governments/niti-aayog.webp' },
  { name: 'Digital India', logo: '/images/sponsors/governments/digital-india.webp' },
  { name: 'National e-Governance Division (NeGD)', logo: '/images/sponsors/governments/NeGD.webp' },
  { name: 'Ministry of Road Transport & Highways', logo: '/images/sponsors/governments/mrt-govt-of-india.webp' },
  { name: 'Government of Maharashtra', logo: '/images/sponsors/governments/govt-maharashtra.webp' },
  { name: 'Government of Andhra Pradesh', logo: '/images/sponsors/governments/govt-andhra-pradesh.webp' },
  { name: 'Controller of Certifying Authorities (CCA)', logo: '/images/sponsors/governments/CCA.webp' },
];

export function getArchivedMediaPartners(): PartnerLogoItem[] {
  const raw = archivedPartnersRaw as {
    categorized?: Array<{
      category_name?: string;
      entity?: Array<{ entity_name?: string; image_url?: string }>;
    }>;
  };
  const extracted: PartnerLogoItem[] = [];
  if (Array.isArray(raw?.categorized)) {
    for (const cat of raw.categorized) {
      const name = (cat.category_name || '').toLowerCase();
      if (name.includes('media') && Array.isArray(cat.entity)) {
        for (const item of cat.entity) {
          if (item.entity_name && item.image_url) {
            extracted.push({
              name: item.entity_name,
              logo: item.image_url.replace(/^\/mumbai\/enterprise/i, ''),
            });
          }
        }
      }
    }
  }
  return extracted;
}

export const EXHIBITION_FOOTPRINTS = [
  {
    size: '12 sqm',
    title: '12 sqm Prime Island (Lead Partner)',
    desc: 'Exclusive 1-position Lead Partner island showcase paired with a 30-Min Keynote, 1 Panel Seat, and a CXO Boardroom.',
  },
  {
    size: '9 sqm',
    title: '9 sqm Standard Booth (Platinum / Gold)',
    desc: 'Standardized 9 sqm executive demonstration space paired with a 30-Minute Standalone Stage Thought Leadership Session.',
  },
  {
    size: '9 sqm',
    title: '9 sqm Standard Booth (Silver / Bronze / Exhibitor)',
    desc: 'Turnkey 9 sqm standard exhibition space designed for live enterprise architecture demonstrations and buyer engagement.',
  },
  {
    size: 'Boardrooms',
    title: '2 Parallel Closed-Door Boardrooms (Day 1)',
    desc: 'Chatham House Rule executive boardrooms hosting 15 pre-qualified CXOs per room (11:30–13:00 and 15:30–17:00).',
  },
];

/* ================= NETWORKING DATA ================= */

export const NETWORKING_WAYS_TO_CONNECT = [
  {
    title: 'AI Matchmaking',
    desc: 'Algorithmic pre-scheduled 20-min 1-on-1 meetings connecting enterprise buyers and vetted solution providers.',
    href: '/networking/ai-matchmaking',
    action: 'Explore',
  },
  {
    title: 'AI Photo Gallery',
    desc: 'High-resolution executive photography from the global series, indexed instantly using AI face recognition.',
    href: '/networking/photo-gallery',
    action: 'Explore',
  },
];

export const NETWORKING_ROLES = [
  'Chief Information Officer (CIO)',
  'Chief AI Officer (CAIO)',
  'Chief Technology Officer (CTO)',
  'Chief Data Officer (CDO)',
  'Chief Information Security Officer (CISO)',
  'Chief Operating Officer (COO)',
  'Chief Enterprise Architect',
  'Head of Enterprise Transformation & GRC',
];

export const NETWORKING_INDUSTRIES = [
  'Retail and Ecommerce',
  'Education',
  'Telecommunications',
  'Supply Chain and Logistics',
  'Agriculture',
  'Energy and Utilities',
  'Government, Public Sector and Smart Cities',
  'Media and Entertainment',
  'Travel and Tourism',
  'Banking, Financial Services and Insurance',
  'Manufacturing',
  'Healthcare and Pharma',
];

export const AI_MATCHMAKING_FOCUS_AREAS = [
  'AI & Data',
  'Marketing & Branding',
  'Finance & Investment',
  'Leadership & Management',
  'Sustainable Tech',
  'Health & Wellness',
  'Startup & Entrepreneurship',
  'Digital Transformation',
  'Product Development',
];

export const ATTENDEE_APP_BADGES = [
  { label: 'Agenda', icon: '/icons/attendee-app/calendar-lines-pen.webp' },
  { label: 'Networking', icon: '/icons/attendee-app/network-user.webp' },
  { label: 'Speakers', icon: '/icons/attendee-app/wais-speaker-icon-matched.webp' },
  { label: 'Sponsors', icon: '/icons/attendee-app/money-check.webp' },
  { label: 'Exhibitors', icon: '/icons/attendee-app/exhibitor.webp' },
  { label: 'QR Scan', icon: '/icons/attendee-app/qr-scan.webp' },
  { label: 'Business Cards', icon: '/icons/attendee-app/personal-finance.webp' },
  { label: 'Chat', icon: '/icons/attendee-app/comment-dots.webp' },
];

/* ================= HUBSPOT ENQUIRY & ONBOARDING PAGES CONFIG ================= */

export interface FormPageConfig {
  route: string;
  pageTitle: string;
  eyebrow: string;
  headingLead: string;
  headingAccent: string;
  description: string;
  portalId: string;
  formId: string;
  region: string;
  showBackHome?: boolean;
}

export const FORM_PAGES: Record<string, FormPageConfig> = {
  '/sponsorship-enquiry': {
    route: '/sponsorship-enquiry',
    pageTitle: 'Sponsorship Enquiry | World AI Show: Mumbai 2027',
    eyebrow: 'Commercial Partnerships · Mumbai 2027',
    headingLead: 'Secure Your Enterprise Presence for',
    headingAccent: 'Mumbai 2027',
    description:
      'Enquire about packages, thought leadership sessions, and closed-door CXO boardrooms at World AI Show: The Enterprise Edition | Mumbai.',
    portalId: '2953901',
    formId: '8d08e722-df77-4c4e-a59d-485b4ea55c5a',
    region: 'na1',
    showBackHome: true,
  },
  '/speaker-enquiry': {
    route: '/speaker-enquiry',
    pageTitle: 'Speaker Application | World AI Show: Mumbai 2027',
    eyebrow: 'Call for Enterprise Speakers · Mumbai 2027',
    headingLead: 'Apply to Join the',
    headingAccent: 'Enterprise Speakers',
    description:
      'Seeking CIOs, CAIOs, CTOs, and Transformation Leaders with live production evidence: case study topic, problem statement, original baseline, and verified ROI outcomes.',
    portalId: '2953901',
    formId: 'c72ca2c0-7b40-4d9c-bc42-782492f569c9',
    region: 'na1',
    showBackHome: true,
  },
  '/media-enquiry': {
    route: '/media-enquiry',
    pageTitle: 'Media Accreditation | World AI Show: Mumbai 2027',
    eyebrow: 'Media & Press · Mumbai 2027',
    headingLead: 'Apply for',
    headingAccent: 'Media Accreditation',
    description:
      'Request press credentials, executive interview room access, and editorial distribution for World AI Show: The Enterprise Edition | Mumbai 2027 (20–21 April 2027 · 2 Days).',
    portalId: '2953901',
    formId: '407df524-6be1-4c73-970e-789cb654b732',
    region: 'na1',
    showBackHome: true,
  },
  '/association-enquiry': {
    route: '/association-enquiry',
    pageTitle: 'Association Partnership | World AI Show: Mumbai 2027',
    eyebrow: 'Associations & Trade Bodies · India Series',
    headingLead: 'Partner with the',
    headingAccent: 'World AI Show Series',
    description:
      'Industry councils, trade chambers, and professional AI bodies: collaborate across Edition 1 in Mumbai (20–21 April 2027), Regional Chapters (Q2–Q3), and the Series Finale (Q4).',
    portalId: '2953901',
    formId: '7e0a3c5a-60c6-4297-8b80-fa6bd87f013a',
    region: 'na1',
    showBackHome: true,
  },
  '/general-enquiry': {
    route: '/general-enquiry',
    pageTitle: 'General Enquiry | World AI Show: Mumbai 2027',
    eyebrow: 'General & Delegate Enquiry · Mumbai 2027',
    headingLead: 'General',
    headingAccent: 'Enquiry',
    description:
      'Have questions about passes or just attending World AI Show: The Enterprise Edition? Complete the form below and our team will respond promptly.',
    portalId: '2953901',
    formId: '4ae3ea2b-ac1b-43d0-8636-01adad72c469',
    region: 'na1',
    showBackHome: true,
  },
  '/sponsor-onboarding': {
    route: '/sponsor-onboarding',
    pageTitle: 'Sponsor Onboarding | World AI Show: Mumbai 2027',
    eyebrow: 'Sponsor Onboarding · Mumbai 2027',
    headingLead: 'Sponsor',
    headingAccent: 'Onboarding',
    description:
      'Please complete the form below to submit your company branding, assets, and onboarding details for World AI Show — Enterprise (Mumbai 2027).',
    portalId: '2953901',
    formId: '15803138-d470-4182-b183-f53d98e622c0',
    region: 'na1',
    showBackHome: false,
  },
  '/speaker-onboarding': {
    route: '/speaker-onboarding',
    pageTitle: 'Speaker Onboarding | World AI Show: Mumbai 2027',
    eyebrow: 'Speaker Onboarding',
    headingLead: 'Speaker',
    headingAccent: 'Onboarding',
    description:
      'Please complete the form below to confirm your participation and provide us with the necessary details for your session at World AI Show — Enterprise (Mumbai 2027).',
    portalId: '2953901',
    formId: '12dd9b9c-597d-4dd7-88e9-f42a62a23451',
    region: 'na1',
    showBackHome: false,
  },
  '/association-partner-onboarding': {
    route: '/association-partner-onboarding',
    pageTitle: 'Association Partner Onboarding | World AI Show: Mumbai 2027',
    eyebrow: 'Association Partner Onboarding · Mumbai 2027',
    headingLead: 'Association Partner',
    headingAccent: 'Onboarding',
    description:
      'Please complete the form below to submit your association logo, branding assets, and partner onboarding details for World AI Show — Enterprise (Mumbai 2027).',
    portalId: '2953901',
    formId: '74b11cb8-ed5d-476d-bbf2-cac0ac19b8c8',
    region: 'na1',
    showBackHome: false,
  },
};
