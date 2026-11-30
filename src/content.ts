export type Category = 'platform' | 'mobile' | 'fullstack';
export type Status = 'Live' | 'In QA' | 'Private';

export interface Shot {
  src: string;
  alt: string;
}

export interface Fact {
  value: string;
  label: string;
}

export type Cover =
  | { kind: 'stage'; url: string; desktop: Shot; mobile: Shot }
  | { kind: 'scroll'; url: string; page: Shot }
  | { kind: 'info'; facts: Fact[]; screen: Shot; frame: 'phone' | 'browser'; url?: string }
  | { kind: 'code'; facts: Fact[]; file: string; code: string }
  | { kind: 'strip'; screens: [Shot, Shot, Shot]; steps: [string, string, string] };

export interface Project {
  id: string;
  name: string;
  tagline: string;
  status: Status;
  categories: Category[];
  colour: string;
  ink: string;
  cover: Cover;
  points: string[];
  stack: string[];
  link?: { href: string; label: string };
}

export interface Role {
  dates: string;
  title: string;
  org: string;
  client?: string;
  place: string;
  points: string[];
}

export const profile = {
  name: 'Debdaru Dasgupta',
  role: 'Software Engineer',
  focus: 'Flutter · Product platforms · Full-stack',
  location: 'Agartala, India',
  availability: 'Open to remote roles',
  email: 'debdarudasgupta0799@gmail.com',
  github: 'https://github.com/Debdaru07',
  linkedin: 'https://www.linkedin.com/in/debdaru-dasgupta-a64323197/',
  resume: '/Debdaru_Dasgupta_Resume.pdf',
  intro:
    'I build products end to end: Flutter apps for enterprise retail, multi-tenant SaaS platforms, and the shared kits, theming engines and release tooling that sit underneath them.',
};

export const stats = [
  { value: 4, suffix: '+', label: 'years shipping production software' },
  { value: 10, suffix: '+', label: 'products designed and built' },
  { value: 5, suffix: '', label: 'AI-powered MVPs led' },
  { value: 4, suffix: '', label: 'SDKs: Flutter, Web, React, React Native' },
];

export const roles: Role[] = [
  {
    dates: 'Feb 2026 — Now',
    title: 'Software Engineer (Flutter)',
    org: 'Outsourced Global',
    client: 'QJumper · AU/NZ food-retail ordering & POS',
    place: 'Remote',
    points: [
      'Build the Flutter POS and online-ordering apps that 30+ food-retail stores across Australia and New Zealand run on, handling 3,000+ orders a day.',
      'Architected shared libraries and a token-based dynamic theming system reused across 3 repositories.',
      'Ship behind LaunchDarkly feature flags to cut rollback time, sync orders in realtime across store devices on Ably, and gate every PR with Patrol tests in GitHub Actions.',
      'Instrument New Relic for crash analytics, logging and performance monitoring.',
    ],
  },
  {
    dates: 'Mar 2025 — Feb 2026',
    title: 'Software Engineer',
    org: 'Tri Color Initiatives',
    client: 'Illumia Ventures · Dubai',
    place: 'Panchkula, India',
    points: [
      'Led Flutter development of five AI-powered MVPs, from architecture to release, in a team of 6 developers.',
      'Built an AI language tutor with voice and text conversations on GPT, Whisper and the Assistants API; prototyped PDF question-answering with retrieval on ChromaDB.',
      'Standardised MVVM + Riverpod and a shared component library across every project; mentored 2 Flutter interns.',
    ],
  },
  {
    dates: 'Aug 2022 — Feb 2025',
    title: 'Software Engineer',
    org: 'Agelix Consulting',
    place: 'Gurugram, India',
    points: [
      'Built Service Maestro, an enterprise field-service app live on Google Play and the App Store.',
      'Delivered Flutter clients for Government Case Management and Contract Lifecycle Management platforms.',
      'Automated Android, iOS and Flutter Web releases with Azure DevOps CI/CD.',
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'aangan',
    name: 'Aangan',
    tagline: 'Wedding invitations rooted in the couple’s culture.',
    status: 'Live',
    categories: ['platform', 'fullstack'],
    colour: '#8E1B2B',
    ink: '#FFFFFF',
    cover: {
      kind: 'scroll',
      url: 'aangan-invites.web.app',
      page: { src: 'aangan/invite', alt: 'A Bengali-style Aangan invite on a phone: betel-leaf opening, save the date, celebrations, venue map, RSVP and blessings' },
    },
    points: [
      '14 culture styles covering 39 regional traditions, with mixed-culture weddings where each ceremony keeps its own look.',
      'Per-couple portals plus a platform control console with audit log, kill switches and draft-to-live publishing.',
      'One API on PostgreSQL, MySQL and PGlite, all tested in CI; motion budget keeps openings under 4.5 seconds.',
    ],
    stack: ['React', 'TypeScript', 'Fastify', 'Kysely', 'PostgreSQL', 'Vercel'],
    link: { href: 'https://aangan-invites.web.app', label: 'aangan-invites.web.app' },
  },
  {
    id: 'theme-studio',
    name: 'Theme Studio',
    tagline: 'Runtime theming for SaaS sold to many brands.',
    status: 'Live',
    categories: ['platform', 'mobile'],
    colour: '#111111',
    ink: '#FFFFFF',
    cover: {
      kind: 'info',
      frame: 'browser',
      facts: [
        { value: '4', label: 'SDKs: Flutter, Web, React, React Native' },
        { value: '4 → 1', label: 'theme layers resolve into one token set' },
        { value: 'AA', label: 'contrast checked; failing themes can’t publish' },
      ],
      screen: { src: 'theme-studio/desktop', alt: 'Theme Studio editor with brand tokens and a live app preview' },
    },
    points: [
      'Platform → agency → project → client-app themes resolve into one token set; apps re-theme at runtime with no rebuild or store release.',
      'Live preview on phone, tablet and desktop, drafts, history and publishing.',
      'SDKs for Flutter, Web, React and React Native; packages published on npm.',
    ],
    stack: ['Fastify', 'libSQL', 'React', 'Flutter', 'React Native', 'Zod'],
    link: { href: 'https://www.npmjs.com/package/@debdaru07/react', label: 'npm · @debdaru07/react' },
  },
  {
    id: 'platform-console',
    name: 'Platform Console',
    tagline: 'Plans, feature flags and releases for every product.',
    status: 'In QA',
    categories: ['platform', 'fullstack'],
    colour: '#1F4E79',
    ink: '#FFFFFF',
    cover: {
      kind: 'info',
      frame: 'browser',
      facts: [
        { value: '16', label: 'features across QR Ordering and Turf Booking' },
        { value: 'SSE', label: 'pushes each change to product APIs in seconds' },
      ],
      screen: { src: 'platform-console/desktop', alt: 'Platform Console customer screen with plan, feature flags and overrides' },
    },
    points: [
      'Per-customer subscriptions, plans, overrides and bundles resolve into versioned entitlement snapshots.',
      'Product APIs follow changes in seconds over SSE, with ETag polling as the fallback.',
      'Release records drive in-app update prompts and block outdated clients.',
    ],
    stack: ['Fastify', 'Kysely', 'PostgreSQL', 'React', 'SSE'],
  },
  {
    id: 'qr-ordering',
    name: 'QR Ordering',
    tagline: 'Scan the table, order, done — for cafés and restaurants.',
    status: 'In QA',
    categories: ['fullstack'],
    colour: '#E4572E',
    ink: '#FFFFFF',
    cover: {
      kind: 'stage',
      url: 'staff portal · live orders',
      desktop: { src: 'qr-ordering/desktop', alt: 'Staff live order board with orders moving from new to ready' },
      mobile: { src: 'qr-ordering/mobile', alt: 'Guest menu with photos, opened from a table QR code' },
    },
    points: [
      'White-label guest ordering page plus a staff portal with a live order board, menu photos and printable table QRs.',
      'Guest order changes, waiter calls, refunds and plan-based feature gates from Platform Console.',
      'Published as packages that the Turf Booking admin embeds as its café.',
    ],
    stack: ['Fastify', 'Kysely', 'PostgreSQL', 'React', 'Supabase'],
  },
  {
    id: 'turf-booking',
    name: 'Turf Booking',
    tagline: 'Book a pitch, order food to it.',
    status: 'In QA',
    categories: ['mobile', 'fullstack'],
    colour: '#B6E61B',
    ink: '#0B0B0B',
    cover: {
      kind: 'strip',
      steps: ['Slot', 'Pay', 'Food'],
      screens: [
        { src: 'turf-booking/mobile-1', alt: 'Slot picker with off-peak and peak prices, two evening slots selected' },
        { src: 'turf-booking/mobile-2', alt: 'Checkout with a hold timer, peak lines, coupon field and a 25% advance option' },
        { src: 'turf-booking/mobile-3', alt: 'Pitch-side café menu with photos and a cart' },
      ],
    },
    points: [
      'Flutter player app, React venue admin and a Node API, each in Clean Architecture with architecture tests.',
      'Peak pricing, coupons and an owner-configurable loyalty programme.',
      'Pitch-side food ordering through the QR Ordering integration.',
    ],
    stack: ['Flutter', 'React', 'Fastify', 'PostgreSQL', 'Firebase'],
  },
  {
    id: 'keyhand',
    name: 'Keyhand',
    tagline: 'Hire a verified driver for your own car.',
    status: 'Live',
    categories: ['fullstack'],
    colour: '#F2A100',
    ink: '#0B0B0B',
    cover: {
      kind: 'stage',
      url: 'keyhand-app.web.app',
      desktop: { src: 'keyhand/desktop', alt: 'Owner’s trip request with driver bids' },
      mobile: { src: 'keyhand/mobile', alt: 'Live trip screen on a phone' },
    },
    points: [
      'Owners post trips, verified drivers bid; live trip links, start codes and hold-to-SOS.',
      'Web push over FCM, Leaflet maps and a daily cron that expires requests and pauses lapsed licences.',
      'Playwright end-to-end trip tests and Firestore rules tests in CI.',
    ],
    stack: ['React', 'Firestore', 'Vercel', 'FCM', 'Playwright'],
    link: { href: 'https://keyhand-app.web.app', label: 'keyhand-app.web.app' },
  },
  {
    id: 'declutter',
    name: 'DeClutter',
    tagline: 'Give things away to people nearby.',
    status: 'Live',
    categories: ['mobile', 'fullstack'],
    colour: '#2E7D5B',
    ink: '#FFFFFF',
    cover: {
      kind: 'stage',
      url: 'declutter-debdaru.web.app',
      desktop: { src: 'declutter/desktop', alt: 'Feed of free items near you' },
      mobile: { src: 'declutter/mobile', alt: 'Item detail with photo and request button' },
    },
    points: [
      'Web app plus an Expo React Native app on one Supabase backend.',
      'Branded at runtime through Theme Studio.',
      'GitHub Actions deploys QA, then production, on every push.',
    ],
    stack: ['React', 'React Native', 'Expo', 'Supabase', 'Firebase'],
    link: { href: 'https://declutter-debdaru.web.app', label: 'declutter-debdaru.web.app' },
  },
  {
    id: 'cue-hisaab',
    name: 'Cue Hisaab',
    tagline: 'Who pays for the frame? Snooker and pool, settled.',
    status: 'Live',
    categories: ['fullstack'],
    colour: '#0F5132',
    ink: '#FFFFFF',
    cover: {
      kind: 'scroll',
      url: 'cue-hisaab.web.app',
      page: { src: 'cue-hisaab/page', alt: 'A live snooker session: ₹55 per frame, what each player owes, every frame and the table clock' },
    },
    points: [
      'Splits a parlour bill per frame, with fewest-transfer settle-up and a running khata.',
      'Ladders and ranks for snooker and 8/9/10-ball, per-parlour rates.',
      'A mascot that talks in Agartala Bangla; used by real players at local parlours.',
    ],
    stack: ['React', 'Firebase', 'Firestore'],
    link: { href: 'https://cue-hisaab.web.app', label: 'cue-hisaab.web.app' },
  },
  {
    id: 'upforit',
    name: 'Up For It?',
    tagline: 'Real-world plans: “Anyone up for it?”',
    status: 'In QA',
    categories: ['mobile', 'fullstack'],
    colour: '#8B3DFF',
    ink: '#FFFFFF',
    cover: {
      kind: 'strip',
      steps: ['Browse', 'Join', 'It’s on'],
      screens: [
        { src: 'upforit/mobile-1', alt: 'Discover: plans near you with spots left and how many are going' },
        { src: 'upforit/mobile-2', alt: 'A convoy plan with public questions and 3 of 4 people needed to go live' },
        { src: 'upforit/mobile-3', alt: 'The plan is live: group chat and the meeting code' },
      ],
    },
    points: [
      'Host or join gedis, rides, runs and café hops; ideas go live when enough people are in.',
      'SQL-agnostic data layer tested on PostgreSQL and MySQL in CI.',
      'Android builds ship to testers through Firebase App Distribution.',
    ],
    stack: ['React Native', 'React', 'Fastify', 'Kysely', 'Neon'],
  },
  {
    id: 'app-kit',
    name: 'App Kit',
    tagline: 'The shared foundation under my products.',
    status: 'Private',
    categories: ['platform', 'mobile'],
    colour: '#3A3A3A',
    ink: '#FFFFFF',
    cover: {
      kind: 'code',
      facts: [
        { value: '4 + 1', label: 'npm packages plus a Flutter kit' },
        { value: '3', label: 'products built on it' },
      ],
      file: 'qr-ordering · features/console.ts',
      code: `const client = createEntitlementsClient({
  baseUrl: url,
  serviceKey: key || undefined,
  store,
  onError: (err) => log.warn?.({ err }, 'platform console: entitlements sync failed, using the last snapshot'),
});

// in the staff app
const canEdit = useFeature('order_edits');`,
    },
    points: [
      'Private npm packages (web core, React UI, server kit, tooling) and a Flutter kit.',
      'Entitlements client, in-app update system, and HTTP clients that ride out sleeping free-tier servers.',
      'Versioned, tagged releases consumed by QR Ordering, Turf Booking and Platform Console.',
    ],
    stack: ['TypeScript', 'React', 'Flutter', 'GitHub Packages'],
  },
];

export const earlier = [
  { name: 'NewsForg', note: 'News CMS with a Node.js backend', href: 'https://newsforg.netlify.app/' },
  { name: 'InventoPro', note: 'Inventory management', href: 'https://inventopro.netlify.app/' },
  { name: "Let's Chat", note: 'WebSocket chat with image sharing' },
];

export const categories: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'Everything' },
  { id: 'platform', label: 'Platforms' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'fullstack', label: 'Full-stack' },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Mobile', items: ['Flutter', 'Dart', 'Riverpod', 'Bloc', 'React Native', 'Expo', 'Android', 'iOS'] },
  { group: 'Web', items: ['TypeScript', 'React', 'Vite', 'Flutter Web', 'CSS'] },
  { group: 'Backend & data', items: ['Node.js', 'Fastify', 'Kysely', 'PostgreSQL', 'Supabase', 'Firebase', 'Firestore', 'REST', 'GraphQL', 'WebSockets', 'SSE'] },
  { group: 'Quality & delivery', items: ['Clean Architecture', 'SOLID', 'Patrol', 'Playwright', 'GitHub Actions', 'Azure DevOps', 'LaunchDarkly', 'New Relic', 'Ably'] },
  { group: 'AI', items: ['OpenAI GPT', 'Whisper', 'Assistants API', 'LLM integration', 'Claude Code', 'Cursor'] },
];

export const education = [
  {
    title: 'Data Science & AI',
    org: 'IIT Roorkee × Masai',
    note: '9-month online programme',
  },
  {
    title: 'B.Tech, Electronics & Telecommunication',
    org: 'KIIT, Bhubaneswar',
    note: '2018 — 2022 · CGPA 8.0',
  },
];

export const marquee = ['Flutter', 'Clean Architecture', 'Multi-tenant SaaS', 'Design systems', 'Feature flags', 'Realtime', 'CI/CD', 'AI products', 'TypeScript', 'Riverpod'];
