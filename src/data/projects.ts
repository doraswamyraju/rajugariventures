export type PlatformType = 'Web' | 'Android' | 'iOS';

export interface FlagshipProject {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  category: string;
  url: string;
  domain: string;
  platforms: PlatformType[];
  highlights: string[];
  accentHex: string;
  gradientClass: string;
  mockMetricLabel: string;
  mockMetricValue: string;
  mockCards: [string, string, string];
}

export interface WebsiteProject {
  id: string;
  name: string;
  url: string;
  domain: string;
  industry:
    | 'Travel & Hospitality'
    | 'Real Estate & Energy'
    | 'IT, Telecom & Industrial'
    | 'Software & POS'
    | 'Community & Non-Profit';
  summary: string;
  initials: string;
  accentHex: string;
}

export const FLAGSHIP_ECOSYSTEMS: FlagshipProject[] = [
  {
    id: 'vrhere',
    name: 'VR Here BMS',
    shortName: 'VR Here',
    tagline:
      'Complete Business Management Solutions uniting operations, billing, staff workflows, and executive reporting across web and mobile.',
    category: 'Business Management Suite',
    url: 'https://vrhere.in/',
    domain: 'vrhere.in',
    platforms: ['Web', 'Android', 'iOS'],
    highlights: ['Operations & Billing', 'Cross-Platform Sync', 'Role-Based Control'],
    accentHex: '#EF4444',
    gradientClass: 'from-red-500/30 via-orange-500/15 to-transparent',
    mockMetricLabel: 'Active Workflows',
    mockMetricValue: '24/7 Sync',
    mockCards: ['Invoice & GST', 'Team Tasks', 'Live Reports'],
  },
  {
    id: 'medmarg',
    name: 'MedMarg Health & Diagnostics',
    shortName: 'MedMarg',
    tagline:
      'Patient-first healthtech ecosystem connecting diagnostic lab bookings, digital test reports, and clinic coordination.',
    category: 'HealthTech Ecosystem',
    url: 'https://medmarg.com/',
    domain: 'medmarg.com',
    platforms: ['Web', 'Android', 'iOS'],
    highlights: ['Lab & Slot Booking', 'Digital Reports', 'Patient Companion App'],
    accentHex: '#10B981',
    gradientClass: 'from-emerald-500/30 via-cyan-500/15 to-transparent',
    mockMetricLabel: 'Diagnostics Flow',
    mockMetricValue: 'Instant Care',
    mockCards: ['Book Lab Test', 'Smart Reports', 'Home Sample'],
  },
  {
    id: 'letstrack',
    name: 'LetsTrack — Live Chat & CRM',
    shortName: 'LetsTrack',
    tagline:
      'Real-time omnichannel agent inbox, live customer chat, and sales pipeline CRM built for instant response on desktop and mobile.',
    category: 'SaaS & Live CRM',
    url: 'https://letstrack.manacity.in/',
    domain: 'letstrack.manacity.in',
    platforms: ['Web', 'Android', 'iOS'],
    highlights: ['Live Agent Inbox', 'Lead Tracking CRM', 'Push Notifications'],
    accentHex: '#38BDF8',
    gradientClass: 'from-sky-500/30 via-indigo-500/15 to-transparent',
    mockMetricLabel: 'Agent Response',
    mockMetricValue: 'Real-Time',
    mockCards: ['Live Conversations', 'Deal Pipeline', 'Agent Alerts'],
  },
  {
    id: 'manacity',
    name: 'ManaCity',
    shortName: 'ManaCity',
    tagline:
      'Hyperlocal city commerce, local business discovery, and on-demand services engineered for fast mobile browsing.',
    category: 'Hyperlocal Platform',
    url: 'https://manacity.in/',
    domain: 'manacity.in',
    platforms: ['Web', 'Android', 'iOS'],
    highlights: ['City Discovery', 'Vendor Storefronts', 'Mobile-First Speed'],
    accentHex: '#FF6B00',
    gradientClass: 'from-brand-orange/35 via-amber-500/15 to-transparent',
    mockMetricLabel: 'City Network',
    mockMetricValue: 'Hyperlocal',
    mockCards: ['Local Services', 'Verified Stores', 'Direct Leads'],
  },
  {
    id: 'thodu',
    name: 'Thodu by Sriddha',
    shortName: 'Thodu',
    tagline:
      'Unified multi-platform service and community ecosystem crafted with native mobile ergonomics and scalable web architecture.',
    category: 'Multi-Platform App',
    url: 'https://thodu.sriddha.com/',
    domain: 'thodu.sriddha.com',
    platforms: ['Web', 'Android', 'iOS'],
    highlights: ['Unified Backend', 'Native Mobile UI', 'Web Portal'],
    accentHex: '#A855F7',
    gradientClass: 'from-purple-500/30 via-pink-500/15 to-transparent',
    mockMetricLabel: 'Platform Reach',
    mockMetricValue: '3 Platforms',
    mockCards: ['Service Hub', 'Mobile Alerts', 'Cloud Sync'],
  },
  {
    id: 'sribalaji-suite',
    name: 'Sri Balaji Renewables SMS & POS',
    shortName: 'SBR Suite',
    tagline:
      'Enterprise solar management system (SMS), cloud point-of-sale (POS), and corporate web platform powering field & retail teams.',
    category: 'Enterprise ERP & POS',
    url: 'https://pos.sribalajirenewables.com/',
    domain: 'pos.sribalajirenewables.com',
    platforms: ['Web', 'Android', 'iOS'],
    highlights: ['Cloud POS Billing', 'Solar Field SMS', 'Inventory & Orders'],
    accentHex: '#3B82F6',
    gradientClass: 'from-blue-500/30 via-brand-orange/15 to-transparent',
    mockMetricLabel: 'Branch Billing',
    mockMetricValue: 'POS + SMS',
    mockCards: ['Fast Checkout', 'Solar Quotes', 'Stock Ledger'],
  },
];

export const CLIENT_WEBSITES: WebsiteProject[] = [
  {
    id: 'cstravels',
    name: 'CS Travels Tirupati',
    url: 'https://cstravelsintirupati.com/',
    domain: 'cstravelsintirupati.com',
    industry: 'Travel & Hospitality',
    summary: 'Car rental, Tirupati temple packages, and instant inquiry website.',
    initials: 'CS',
    accentHex: '#FF6B00',
  },
  {
    id: 'klcar',
    name: 'KL Car Travels & Tours',
    url: 'https://klcartravelsandtours.com/',
    domain: 'klcartravelsandtours.com',
    industry: 'Travel & Hospitality',
    summary: 'Fleet catalog and outstation cab booking portal optimized for mobile.',
    initials: 'KL',
    accentHex: '#F59E0B',
  },
  {
    id: 'omvaraha',
    name: 'Om Varaha Balaji Dormitory',
    url: 'https://omvarahabalajidormitory.com/',
    domain: 'omvarahabalajidormitory.com',
    industry: 'Travel & Hospitality',
    summary: 'Pilgrim stay & dormitory booking showcase with instant contact flow.',
    initials: 'OV',
    accentHex: '#FB923C',
  },
  {
    id: 'amrutha',
    name: 'Amrutha Developers',
    url: 'https://amruthadevelopers.com/',
    domain: 'amruthadevelopers.com',
    industry: 'Real Estate & Energy',
    summary: 'Real estate developments showcase and buyer lead-capture platform.',
    initials: 'AD',
    accentHex: '#10B981',
  },
  {
    id: 'sribalaji-web',
    name: 'Sri Balaji Renewables',
    url: 'https://sribalajirenewables.com/',
    domain: 'sribalajirenewables.com',
    industry: 'Real Estate & Energy',
    summary: 'Corporate solar and clean-energy solutions web presence.',
    initials: 'SB',
    accentHex: '#3B82F6',
  },
  {
    id: 'sribalaji-pos',
    name: 'Sri Balaji Renewables POS',
    url: 'https://pos.sribalajirenewables.com/',
    domain: 'pos.sribalajirenewables.com',
    industry: 'Software & POS',
    summary: 'Cloud point-of-sale and billing web software for retail & energy.',
    initials: 'SP',
    accentHex: '#60A5FA',
  },
  {
    id: 'larkenit',
    name: 'Larken IT',
    url: 'https://larkenit.com/',
    domain: 'larkenit.com',
    industry: 'IT, Telecom & Industrial',
    summary: 'Enterprise IT consulting and technology solutions corporate site.',
    initials: 'LI',
    accentHex: '#38BDF8',
  },
  {
    id: 'airnetz',
    name: 'Airnetz',
    url: 'https://airnetz.net.in/',
    domain: 'airnetz.net.in',
    industry: 'IT, Telecom & Industrial',
    summary: 'High-speed broadband, networking, and telecom solutions portal.',
    initials: 'AN',
    accentHex: '#818CF8',
  },
  {
    id: 'rocksvel',
    name: 'Rocksvel',
    url: 'https://rocksvel.com/',
    domain: 'rocksvel.com',
    industry: 'IT, Telecom & Industrial',
    summary: 'Modern industrial & product showcase built for global credibility.',
    initials: 'RV',
    accentHex: '#C084FC',
  },
  {
    id: 'jcitirupati',
    name: 'JCI Tirupati Innovations',
    url: 'https://jcitirupatiinnovations.com/',
    domain: 'jcitirupatiinnovations.com',
    industry: 'Community & Non-Profit',
    summary: 'Chapter portal highlighting leadership initiatives, events, and members.',
    initials: 'JC',
    accentHex: '#22D3EE',
  },
  {
    id: 'gatla',
    name: 'Gatla Foundation',
    url: 'https://gatlafoundation.org/',
    domain: 'gatlafoundation.org',
    industry: 'Community & Non-Profit',
    summary: 'Non-profit foundation website driving community impact and outreach.',
    initials: 'GF',
    accentHex: '#34D399',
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
