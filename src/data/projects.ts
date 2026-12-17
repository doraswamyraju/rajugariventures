export type PlatformType = 'Web' | 'Android' | 'iOS';

export interface FlagshipProject {
  id: string;
  name: string;
  tagline: string;
  category: string;
  url: string;
  domain: string;
  platforms: PlatformType[];
  highlights: string[];
  accent: string;
}

export interface WebsiteProject {
  id: string;
  name: string;
  url: string;
  domain: string;
  industry: 'Travel & Hospitality' | 'Real Estate & Energy' | 'IT, Telecom & Industrial' | 'Software & POS' | 'Community & Non-Profit';
  summary: string;
}

export const FLAGSHIP_ECOSYSTEMS: FlagshipProject[] = [
  {
    id: 'vrhere',
    name: 'VR Here BMS',
    tagline: 'Business Management Solutions across web and mobile for daily operations, billing, and team workflows.',
    category: 'Business Management Suite',
    url: 'https://vrhere.in/',
    domain: 'vrhere.in',
    platforms: ['Web', 'Android', 'iOS'],
    highlights: ['Operations & Billing', 'Cross-Platform Sync', 'Role-Based Access'],
    accent: 'from-red-500/25 via-brand-orange/15 to-transparent',
  },
  {
    id: 'medmarg',
    name: 'MedMarg Health & Diagnostics',
    tagline: 'Patient-first healthcare and diagnostics platform connecting bookings, reports, and clinic workflows.',
    category: 'HealthTech Ecosystem',
    url: 'https://medmarg.com/',
    domain: 'medmarg.com',
    platforms: ['Web', 'Android', 'iOS'],
    highlights: ['Patient Booking Portal', 'Diagnostics Workflow', 'Mobile Companion Apps'],
    accent: 'from-emerald-500/25 via-cyan-500/15 to-transparent',
  },
  {
    id: 'manacity',
    name: 'ManaCity',
    tagline: 'Hyperlocal city discovery, services, and digital commerce platform built for speed on mobile and web.',
    category: 'Hyperlocal Platform',
    url: 'https://manacity.in/',
    domain: 'manacity.in',
    platforms: ['Web', 'Android', 'iOS'],
    highlights: ['City Commerce Engine', 'Vendor & User Apps', 'Scalable Cloud API'],
    accent: 'from-brand-orange/30 via-amber-500/15 to-transparent',
  },
  {
    id: 'letstrack',
    name: 'LetsTrack — Live Chat & CRM',
    tagline: 'Real-time agent live chat, lead tracking, and customer relationship management for fast-moving teams.',
    category: 'SaaS & Live CRM',
    url: 'https://letstrack.manacity.in/',
    domain: 'letstrack.manacity.in',
    platforms: ['Web', 'Android', 'iOS'],
    highlights: ['Live Agent Inbox', 'Lead & Pipeline Tracking', 'Instant Mobile Alerts'],
    accent: 'from-sky-500/25 via-indigo-500/15 to-transparent',
  },
  {
    id: 'thodu',
    name: 'Thodu by Sriddha',
    tagline: 'End-to-end digital platform engineered with unified web, Android, and iOS experiences.',
    category: 'Multi-Platform App',
    url: 'https://thodu.sriddha.com/',
    domain: 'thodu.sriddha.com',
    platforms: ['Web', 'Android', 'iOS'],
    highlights: ['Unified API Backend', 'Native Store Builds', 'Responsive Web App'],
    accent: 'from-purple-500/25 via-pink-500/15 to-transparent',
  },
  {
    id: 'sribalaji-suite',
    name: 'Sri Balaji Renewables SMS & POS',
    tagline: 'Enterprise solar management system (SMS), point-of-sale (POS), and corporate web platform.',
    category: 'Enterprise ERP & POS',
    url: 'https://pos.sribalajirenewables.com/',
    domain: 'pos.sribalajirenewables.com',
    platforms: ['Web', 'Android', 'iOS'],
    highlights: ['Cloud POS System', 'Field & Sales SMS App', 'Inventory & Billing'],
    accent: 'from-blue-500/25 via-brand-orange/15 to-transparent',
  },
];

export const CLIENT_WEBSITES: WebsiteProject[] = [
  {
    id: 'cstravels',
    name: 'CS Travels Tirupati',
    url: 'https://cstravelsintirupati.com/',
    domain: 'cstravelsintirupati.com',
    industry: 'Travel & Hospitality',
    summary: 'Car rental, temple tour packages, and instant travel booking website.',
  },
  {
    id: 'klcar',
    name: 'KL Car Travels & Tours',
    url: 'https://klcartravelsandtours.com/',
    domain: 'klcartravelsandtours.com',
    industry: 'Travel & Hospitality',
    summary: 'Fleet showcase and outstation cab booking platform built for mobile leads.',
  },
  {
    id: 'omvaraha',
    name: 'Om Varaha Balaji Dormitory',
    url: 'https://omvarahabalajidormitory.com/',
    domain: 'omvarahabalajidormitory.com',
    industry: 'Travel & Hospitality',
    summary: 'Pilgrim stay & dormitory showcase with direct inquiry and location discovery.',
  },
  {
    id: 'amrutha',
    name: 'Amrutha Developers',
    url: 'https://amruthadevelopers.com/',
    domain: 'amruthadevelopers.com',
    industry: 'Real Estate & Energy',
    summary: 'Real estate project showcase and buyer lead-generation portal.',
  },
  {
    id: 'sribalaji-web',
    name: 'Sri Balaji Renewables',
    url: 'https://sribalajirenewables.com/',
    domain: 'sribalajirenewables.com',
    industry: 'Real Estate & Energy',
    summary: 'Corporate solar and clean-energy solutions web presence.',
  },
  {
    id: 'sribalaji-pos',
    name: 'Sri Balaji Renewables POS',
    url: 'https://pos.sribalajirenewables.com/',
    domain: 'pos.sribalajirenewables.com',
    industry: 'Software & POS',
    summary: 'Web-based point-of-sale and billing software for retail & energy branches.',
  },
  {
    id: 'larkenit',
    name: 'Larken IT',
    url: 'https://larkenit.com/',
    domain: 'larkenit.com',
    industry: 'IT, Telecom & Industrial',
    summary: 'Enterprise IT consulting and technology services corporate site.',
  },
  {
    id: 'airnetz',
    name: 'Airnetz',
    url: 'https://airnetz.net.in/',
    domain: 'airnetz.net.in',
    industry: 'IT, Telecom & Industrial',
    summary: 'High-speed broadband, networking, and telecom solutions portal.',
  },
  {
    id: 'rocksvel',
    name: 'Rocksvel',
    url: 'https://rocksvel.com/',
    domain: 'rocksvel.com',
    industry: 'IT, Telecom & Industrial',
    summary: 'Modern business and product showcase engineered for brand credibility.',
  },
  {
    id: 'jcitirupati',
    name: 'JCI Tirupati Innovations',
    url: 'https://jcitirupatiinnovations.com/',
    domain: 'jcitirupatiinnovations.com',
    industry: 'Community & Non-Profit',
    summary: 'Chapter portal highlighting leadership initiatives, events, and members.',
  },
  {
    id: 'gatla',
    name: 'Gatla Foundation',
    url: 'https://gatlafoundation.org/',
    domain: 'gatlafoundation.org',
    industry: 'Community & Non-Profit',
    summary: 'Non-profit foundation website driving community impact and outreach.',
  },
];

export const CLIENT_BRANDS_MARQUEE = [
  'MedMarg',
  'VR Here BMS',
  'ManaCity',
  'LetsTrack CRM',
  'Thodu',
  'Sri Balaji Renewables',
  'Amrutha Developers',
  'CS Travels Tirupati',
  'KL Car Travels',
  'Om Varaha Balaji Dormitory',
  'Larken IT',
  'Airnetz',
  'Rocksvel',
  'JCI Tirupati',
  'Gatla Foundation',
];
