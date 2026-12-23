// Canonical typed data sourced strictly from d:\data\Documents\myprofolov3\CONTENT-INVENTORY.md
// Phase 4 copy pass: audited and refined via SlopMonster (deslop.py) for direct, human technical writing.

export type ProjectCategory = 'AI & Vision' | 'Data & Tools' | 'Web Apps' | 'Systems & 3D';

export interface MetricItem {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface BenchSpecRow {
  term: string;
  value: string;
}

export interface BenchTrack {
  id: 'vision' | 'data' | 'systems';
  index: string;
  tabLabel: string;
  domainTag: string;
  title: string;
  repoLabel: string;
  metricValue: string;
  metricUnit: string;
  summary: string;
  specs: BenchSpecRow[];
  stack: string[];
  linkUrl: string;
  linkLabel: string;
  bars: number[];
}

export interface ProjectItem {
  id: string;
  title: string;
  repoName?: string;
  subtitle: string;
  role: string;
  category: ProjectCategory;
  primaryLanguage: string;
  keyMetric: string;
  keyMetricUnit: string;
  summary: string;
  problem: string;
  outcomes: string[];
  techStack: string[];
  platforms: string[];
  specs: BenchSpecRow[];
  pipeline: string[];
  repoUrl: string;
  repoIsProfileOnly?: boolean;
  demoUrl?: string;
  demoLabel?: string;
  featured?: boolean;
  previewImage?: string;
  previewPoster?: string;
  previewVideo?: string;
  schematicTheme?: 'vision' | 'data' | 'audit' | 'audio' | 'finance' | 'map' | 'rpg' | 'gym' | 'mcu';
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  focusAreas: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  status: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export interface CapabilityDomain {
  index: string;
  title: string;
  description: string;
  skills: string[];
}

export const IDENTITY = {
  name: 'Nathan Lam',
  initials: 'NL',
  role: 'AI Engineer & Research Assistant',
  statusLabel: 'Research Assistant, Data Science & AI',
  affiliation: 'HKMU',
  affiliationFull: 'Hong Kong Metropolitan University',
  location: 'Hong Kong',
  timezone: 'HKT (UTC+8)',
  email: 'lamnathan645321@gmail.com',
  phone: '+852 9060 9770',
  phoneHref: 'tel:+85290609770',
  githubHandle: 'Nathan00yiu',
  githubUrl: 'https://github.com/Nathan00yiu',
  headline: 'Vision models and browser-native software.',
  subhead: 'PyTorch research at HKMU and fast client-side tools built in Hong Kong.',
  summary:
    'I work as a Research Assistant in Data Science & AI at Hong Kong Metropolitan University, building reproducible PyTorch fusion pipelines, browser SQLite explorers, offline PWAs, and AVR firmware.',
  bio: [
    'I graduated in Data Science and Artificial Intelligence at Hong Kong Metropolitan University, where I now work as a Research Assistant. Most of my day goes into PyTorch vision models, evaluation pipelines, and clean documentation that other researchers can run without fighting dependencies.',
    'Outside research, I build browser software that works without a dedicated backend: client-side SQLite explorers, offline PWAs, Web Audio tools, and occasional C/C++ microcontroller firmware from my PolyU electronic engineering background.',
  ],
} as const;

export const HERO_METRICS: MetricItem[] = [
  {
    id: 'images',
    value: '10,000+',
    label: 'Benchmark images',
    detail: 'Caltech-101 & MVTec',
  },
  {
    id: 'jobs',
    value: '112,410',
    label: 'HK job records',
    detail: 'Browser SQLite (sql.js)',
  },
  {
    id: 'repos',
    value: '13',
    label: 'Public systems',
    detail: 'AI, data, web & MCU',
  },
  {
    id: 'domains',
    value: '5',
    label: 'Technical domains',
    detail: 'Vision to embedded MCU',
  },
];

// Parallel engineering tracks (independent systems — NOT a single sequential cross-project pipeline)
export const BENCH_TRACKS: BenchTrack[] = [
  {
    id: 'vision',
    index: '01',
    tabLabel: 'Vision AI',
    domainTag: 'AI & VISION · PYTORCH',
    title: 'Multimodal Vision-Language Fusion Engine',
    repoLabel: 'vision-language-fusion',
    metricValue: '10,000+',
    metricUnit: 'images benchmarked',
    summary:
      'A PyTorch classification pipeline combining OpenCLIP and DINOv2 embeddings across Caltech-101 and MVTec defect datasets, packaged with Docker, CI/CD, and LDA analysis.',
    specs: [
      { term: 'Backbones', value: 'OpenCLIP ViT-B/16 · DINOv2' },
      { term: 'Benchmarks', value: 'Caltech-101 & MVTec (10,000+ imgs)' },
      { term: 'Analysis', value: 'Zero-shot · Transfer · LDA' },
      { term: 'Runtime', value: 'PyTorch · Docker · HF Spaces' },
    ],
    stack: ['PyTorch', 'OpenCLIP', 'DINOv2', 'Docker', 'CI/CD', 'LDA'],
    linkUrl: 'https://github.com/Nathan00yiu/vision-language-fusion',
    linkLabel: 'Inspect repository',
    bars: [0.38, 0.56, 0.72, 0.89, 0.96, 0.84, 0.68, 0.91, 1.0, 0.86, 0.62, 0.78, 0.94, 0.74, 0.52, 0.44],
  },
  {
    id: 'data',
    index: '02',
    tabLabel: 'Data & SQL',
    domainTag: 'DATA ENGINEERING · SQLITE',
    title: 'JobsDB HK Market Intelligence',
    repoLabel: 'Jobsdb_fulldata_category',
    metricValue: '112,410',
    metricUnit: 'HK postings indexed',
    summary:
      'Python ingestion scripts and a static dashboard that load 112,410 Hong Kong job postings directly into an in-browser SQLite console for salary and district slicing.',
    specs: [
      { term: 'Coverage', value: '112,410 HK listings (Jul–Nov 2026)' },
      { term: 'Query Engine', value: 'Client-side SQLite via sql.js' },
      { term: 'Companion', value: 'cite-audit (OpenAlex & CrossRef)' },
      { term: 'Export', value: 'Live SQL console · Facets · CSV' },
    ],
    stack: ['Python', 'SQLite', 'sql.js', 'Pydantic AI', 'OpenAlex', 'GitHub Pages'],
    linkUrl: 'https://nathan00yiu.github.io/Jobsdb_fulldata_category/',
    linkLabel: 'Open live dashboard',
    bars: [0.28, 0.44, 0.61, 0.54, 0.76, 0.88, 0.95, 0.82, 0.69, 0.92, 0.79, 0.64, 0.84, 0.58, 0.47, 0.36],
  },
  {
    id: 'systems',
    index: '03',
    tabLabel: 'Web · 3D · MCU',
    domainTag: 'APPS, GRAPHICS & FIRMWARE',
    title: 'Browser PWAs, 3D RPG & Embedded Control',
    repoLabel: '7 live apps · Three.js · ATmega328P',
    metricValue: '7 live',
    metricUnit: 'verified browser builds',
    summary:
      'Local-first React & ES module PWAs (Self-Chat Vault in IndexedDB, Fretboard Studio iOS, LedgerFlow, RunLog), a TypeScript Three.js action RPG, and C/C++ AVR robotics firmware.',
    specs: [
      { term: 'Local-First Vault', value: 'Self-Chat Vault · React 19 · Dexie IndexedDB' },
      { term: 'Mobile & Audio', value: 'Fretboard Studio · Web Audio · Capacitor iOS' },
      { term: '3D Graphics', value: 'Shadow Citadel · TypeScript · Three.js GLB' },
      { term: 'Embedded MCU', value: 'ATmega328P · C/C++ PWM feedback loop' },
    ],
    stack: ['TypeScript', 'Three.js', 'Web Audio', 'PWA', 'Drive API', 'C/C++ AVR'],
    linkUrl: 'https://nathan00yiu.github.io/guitar-chord-trainer_v1/',
    linkLabel: 'Open Fretboard Studio',
    bars: [0.46, 0.62, 0.49, 0.81, 0.67, 0.93, 0.58, 0.75, 0.89, 0.63, 0.98, 0.71, 0.55, 0.82, 0.69, 0.42],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'vision-language-fusion',
    title: 'Multimodal Vision-Language Fusion Classification Engine',
    repoName: 'vision-language-fusion',
    subtitle: 'PyTorch OpenCLIP + DINOv2 pipeline deployed to Hugging Face Spaces',
    role: 'ML Engineer',
    category: 'AI & Vision',
    primaryLanguage: 'Python',
    keyMetric: '10,000+',
    keyMetricUnit: 'images benchmarked',
    summary:
      'A PyTorch classification pipeline that fuses OpenCLIP and DINOv2 features across 10,000+ images from Caltech-101 and MVTec, packaged in Docker with CI/CD checks.',
    problem:
      'Object benchmarks and industrial defect datasets behave differently under zero-shot inference. I needed one repeatable PyTorch workflow that handled both domains and deployed cleanly without environment drift.',
    outcomes: [
      'Evaluated zero-shot and fused classification across 10,000+ images on Caltech-101 and MVTec in PyTorch.',
      'Packaged training and inference inside Docker with automated CI/CD checks so runs stay reproducible.',
      'Published an interactive Hugging Face Space and ran Linear Discriminant Analysis (LDA) to separate feature clusters and inspect variable relationships.',
    ],
    techStack: ['PyTorch', 'OpenCLIP', 'DINOv2', 'Docker', 'CI/CD', 'Hugging Face', 'LDA'],
    platforms: ['Docker', 'Hugging Face Spaces'],
    specs: [
      { term: 'Core Stack', value: 'PyTorch, OpenCLIP, Docker, CI/CD, Hugging Face' },
      { term: 'Benchmark Datasets', value: 'Caltech-101 & MVTec (10,000+ images)' },
      { term: 'Pattern Analysis', value: 'Linear Discriminant Analysis (LDA)' },
      { term: 'Deployment Target', value: 'Docker container & Hugging Face Spaces' },
    ],
    pipeline: ['Input Images', 'OpenCLIP + DINOv2', 'Fusion Head', 'LDA Analysis', 'HF Space'],
    repoUrl: 'https://github.com/Nathan00yiu/vision-language-fusion',
    featured: true,
    previewPoster: publicAsset('videos/vision-language-fusion-poster.webp'),
    previewVideo: publicAsset('videos/vision-language-fusion.mp4'),
    schematicTheme: 'vision',
  },
  {
    id: 'jobsdb-hk',
    title: 'JobsDB HK Market Intelligence',
    repoName: 'Jobsdb_fulldata_category',
    subtitle: 'Static Hong Kong job market dashboard powered by browser SQLite',
    role: 'Data Engineer',
    category: 'Data & Tools',
    primaryLanguage: 'Python',
    keyMetric: '112,410',
    keyMetricUnit: 'job postings indexed',
    summary:
      'A Python normalization pipeline and static GitHub Pages explorer indexing 112,410 Hong Kong job postings from July to November 2026 with a live browser SQLite console.',
    problem:
      'Raw Excel exports of Hong Kong job listings are slow to slice manually and painful to host on a paid database. I wanted anyone to inspect salary bands and write ad-hoc SQL straight inside a static browser page.',
    outcomes: [
      'Normalized raw Excel exports into a clean SQLite schema covering salaries, categories, sub-categories, and Hong Kong districts.',
      'Built charts for monthly volume shifts, salary distributions, top hiring categories, districts, work modes, and major employers.',
      'Shipped a browser SQLite explorer on sql.js with facet filters, custom sorting, pagination, live SQL execution, and CSV export.',
    ],
    techStack: ['Python', 'SQLite', 'sql.js', 'JavaScript', 'Data Visualization', 'GitHub Pages'],
    platforms: ['Data Pipeline', 'Web Dashboard'],
    specs: [
      { term: 'Dataset Scope', value: '112,410 HK postings (July to November 2026)' },
      { term: 'Query Engine', value: 'In-browser SQLite via sql.js' },
      { term: 'Capabilities', value: 'Facet filters, salary analytics, SQL console, CSV export' },
    ],
    pipeline: ['Excel Exports', 'Python Normalization', 'SQLite Build', 'sql.js Explorer'],
    repoUrl: 'https://github.com/Nathan00yiu/Jobsdb_fulldata_category',
    demoUrl: 'https://nathan00yiu.github.io/Jobsdb_fulldata_category/',
    demoLabel: 'Live dashboard',
    featured: true,
    previewImage: publicAsset('previews/jobsdb-hk.png'),
    schematicTheme: 'data',
  },
];

// Tier A: 7 Interactive Builds & Previews (zero modals)
export const LIVE_DEMO_PROJECTS: ProjectItem[] = [
  {
    id: 'self-chat-vault',
    title: 'Self-Chat Vault: Local-First Personal Data Vault',
    repoName: 'mobile_datastorage_chatroom',
    subtitle: 'Personal capture vault in IndexedDB with Web Worker search',
    role: 'Frontend Engineer',
    category: 'Web Apps',
    primaryLanguage: 'TypeScript',
    keyMetric: '10k+ msgs',
    keyMetricUnit: 'IndexedDB + Worker search',
    summary:
      'A private chat vault built with React 19 and Dexie.js IndexedDB for offline capture across 3-level nested rooms, virtualized streams, and optional Google Drive appDataFolder backups.',
    problem:
      'Messaging yourself in a chat app is fast for dumping notes and files, yet third-party apps lock away your data and fall apart offline. I wanted that same capture speed stored strictly inside the browser with full-text search and portable exports.',
    outcomes: [
      'Built 3-level nested chat rooms with cycle-safe move guards, virtualized 10k+ message rendering (@tanstack/react-virtual), and off-main-thread MiniSearch Web Worker indexing.',
      'Added rich capture bubbles supporting lazy Shiki code highlighting, interactive checklists, drag-and-drop file attachments, and custom themes with live WCAG 2.1 contrast checks.',
      'Wired least-privilege Google Drive appDataFolder sync alongside lossless JSON backups, Markdown + attachment ZIP export via fflate, Vitest unit tests, and Playwright E2E coverage.',
    ],
    techStack: [
      'React 19',
      'TypeScript',
      'Dexie.js (IndexedDB)',
      'Zustand',
      'TanStack Virtual',
      'MiniSearch Worker',
      'Tailwind CSS v4',
      'Google Drive API',
      'PWA',
    ],
    platforms: ['Web App', 'PWA', 'GitHub Pages'],
    specs: [
      { term: 'Storage & Sync', value: 'Dexie.js v4 IndexedDB + Google Drive appDataFolder' },
      { term: 'Performance', value: '@tanstack/react-virtual (10k+ stream) & MiniSearch Worker' },
      { term: 'Architecture', value: 'Feature-sliced React 19 + Zod + eslint-plugin-boundaries' },
      { term: 'Testing', value: 'Vitest, Testing Library, fake-indexeddb & Playwright' },
    ],
    pipeline: ['Capture Bubble', 'Dexie IndexedDB', 'Worker Search', 'Drive / ZIP Backup'],
    repoUrl: 'https://github.com/Nathan00yiu/mobile_datastorage_chatroom',
    demoUrl: 'https://nathan00yiu.github.io/mobile_datastorage_chatroom/',
    demoLabel: 'Live vault app',
    previewImage: publicAsset('previews/self-chat-vault.png'),
    schematicTheme: 'data',
  },
  {
    id: 'cite-audit',
    title: 'cite-audit: Academic Citation & Link Audit Agent',
    repoName: 'citation_AI_agent',
    subtitle: 'Automated checks for reference metadata, dead DOIs, and claim support',
    role: 'Creator & Engineer',
    category: 'Data & Tools',
    primaryLanguage: 'Python',
    keyMetric: '4 formats',
    keyMetricUnit: 'PDF, LaTeX, MD, TXT',
    summary:
      'A Python CLI, library, and web interface that scans research drafts for broken DOIs, dead URLs, metadata drift, missing bibliography entries, and weak claim-to-abstract matches.',
    problem:
      'Checking references by hand right before submission misses soft-404 URLs, wrong publication years, and inline citations that never make it into the bibliography.',
    outcomes: [
      'Extracts inline citations and reference lists from PDF, LaTeX/BibTeX, Markdown, or plain text manuscripts.',
      'Cross-checks bibliographic metadata against OpenAlex and CrossRef while probing DOIs and URLs for dead links or soft 404s.',
      'Pairs deterministic checks with optional scoped AI claim-to-abstract verification and writes structured JSON or Markdown reports.',
    ],
    techStack: ['Python', 'Pydantic AI', 'OpenAlex', 'CrossRef', 'Typer', 'PyMuPDF', 'SQLite'],
    platforms: ['Python CLI', 'Library', 'Web UI'],
    specs: [
      { term: 'Input Formats', value: 'PDF, LaTeX + BibTeX, Markdown, plain text' },
      { term: 'Verification APIs', value: 'OpenAlex & CrossRef' },
      { term: 'Report Outputs', value: 'Structured JSON and Markdown' },
    ],
    pipeline: ['Parse Paper', 'OpenAlex / CrossRef', 'DOI & Link Probe', 'Audit Report'],
    repoUrl: 'https://github.com/Nathan00yiu/citation_AI_agent',
    demoUrl: 'https://nathan00yiu.github.io/citation_AI_agent/',
    demoLabel: 'Live web UI',
    previewImage: publicAsset('previews/cite-audit.png'),
    schematicTheme: 'audit',
  },
  {
    id: 'shadow-citadel',
    title: 'Shadow Citadel: 3D Action RPG',
    repoName: '3dmodel_develop',
    subtitle: 'Third-person browser action RPG written in TypeScript and Three.js',
    role: 'Game & Graphics Engineer',
    category: 'Systems & 3D',
    primaryLanguage: 'TypeScript',
    keyMetric: 'Three.js',
    keyMetricUnit: 'GLB animated 3D RPG',
    summary:
      'A TypeScript and Three.js browser RPG built with Vite, including third-person melee combat, boss fights, multi-stage quests, inventory loot, and local browser saves.',
    problem:
      'Keeping real-time 3D scene rendering, rigged GLB animations, combat state machines, and quest progression decoupled inside a browser codebase gets messy fast without strict boundaries.',
    outcomes: [
      'Built third-person locomotion (walk, sprint, jump, dodge frames) alongside melee combos, whirlwind spins, and fireball casts.',
      'Added multiple enemy types, a boss encounter, NPC dialogue trees, multi-stage quests, gear slots, and loot drops.',
      'Drove entity stats from JSON config files with animated GLB loading and browser save/load persistence.',
    ],
    techStack: ['TypeScript', 'Three.js', 'Vite', 'Node.js', 'GLB Models', 'GitHub Pages'],
    platforms: ['Browser Game', 'GitHub Pages'],
    specs: [
      { term: 'Engine Stack', value: 'TypeScript, Three.js, Vite' },
      { term: 'Gameplay Systems', value: 'Combat, quests, loot, boss AI, save/load' },
      { term: 'Asset Pipeline', value: 'JSON configuration & animated GLB models' },
    ],
    pipeline: ['GLB Assets', 'Three.js Scene', 'Combat & AI', 'Browser Save'],
    repoUrl: 'https://github.com/Nathan00yiu/3dmodel_develop',
    previewPoster: publicAsset('videos/shadow-citadel-poster.webp'),
    previewVideo: publicAsset('videos/shadow-citadel.mp4'),
    schematicTheme: 'rpg',
  },
  {
    id: 'fretboard-studio',
    title: 'Fretboard Studio: Interactive Guitar Chord Trainer',
    repoName: 'guitar-chord-trainer_v1',
    subtitle: 'Offline PWA and Capacitor iOS practice tool with Web Audio playback',
    role: 'Frontend & Audio Engineer',
    category: 'Web Apps',
    primaryLanguage: 'JavaScript',
    keyMetric: 'Web + iOS',
    keyMetricUnit: 'offline PWA & Capacitor',
    summary:
      'An offline Progressive Web App and Capacitor iOS trainer for learning guitar chord voicings, saving custom fingerings, and drilling chord changes on a BPM click.',
    problem:
      'Most guitar web apps bury chord diagrams under frameworks or break without Wi-Fi. I wanted SVG fretboards, synthesized audio, and tempo drills running cleanly from plain ES modules on web and iOS.',
    outcomes: [
      'Built an interactive SVG fretboard with multi-voicing tabs, finger-placement overlays, and a custom chord editor.',
      'Added a BPM transition loop trainer with parent-to-child chord selection plus Web Audio strums, individual plucks, and a built-in metronome.',
      'Packaged offline caching through a Service Worker (sw.js) alongside a Capacitor/Xcode iOS build and GitHub Pages host.',
    ],
    techStack: ['JavaScript (ES6+)', 'Web Audio API', 'SVG', 'PWA / Service Worker', 'Capacitor', 'Xcode'],
    platforms: ['Web App', 'PWA', 'iOS'],
    specs: [
      { term: 'Architecture', value: 'Zero-build ES Modules (data, fretboard, audio, trainer)' },
      { term: 'Audio Engine', value: 'Web Audio API synthesis & BPM metronome' },
      { term: 'Distribution', value: 'GitHub Pages PWA & Capacitor iOS' },
    ],
    pipeline: ['Chord Data', 'SVG Fretboard', 'Web Audio Synth', 'PWA + iOS'],
    repoUrl: 'https://github.com/Nathan00yiu/guitar-chord-trainer_v1',
    demoUrl: 'https://nathan00yiu.github.io/guitar-chord-trainer_v1/',
    demoLabel: 'Live app',
    previewImage: publicAsset('previews/fretboard-studio.png'),
    schematicTheme: 'audio',
  },
  {
    id: 'ledgerflow',
    title: 'LedgerFlow: Personal Finance & Cashflow PWA',
    repoName: 'ledgerflowv2',
    subtitle: 'Local-first expense tracker with custom date ranges and Chart.js views',
    role: 'Full-Stack Frontend Engineer',
    category: 'Web Apps',
    primaryLanguage: 'JavaScript',
    keyMetric: '100% local',
    keyMetricUnit: 'JSON/CSV portable PWA',
    summary:
      'A zero-build ES module finance tracker with Chart.js cashflow graphs, multi-range filtering, JSON/CSV backups, and offline PWA caching.',
    problem:
      'Personal finance apps usually lock your ledger behind a subscription or remote server. I built one that keeps all records in your browser with instant charts and plain file exports.',
    outcomes: [
      'Kept accounting calculations and monthly localStorage writes separate from Chart.js rendering and DOM handlers.',
      'Added flexible time windows (Week, Month, 3 or 6 Months, Year, Total, Custom) paired with category filters and instant text search.',
      'Included one-click JSON/CSV export, JSON restore, light/dark themes, and Service Worker offline support.',
    ],
    techStack: ['JavaScript', 'ES Modules', 'Chart.js 4.4', 'localStorage', 'PWA'],
    platforms: ['Web App', 'PWA'],
    specs: [
      { term: 'Architecture', value: 'financeEngine.js, storageService.js, chartManager.js' },
      { term: 'Analytics', value: 'Chart.js 4.4 cashflow charts & dark/light themes' },
      { term: 'Portability', value: 'Monthly localStorage, JSON/CSV export & import' },
    ],
    pipeline: ['Record Entry', 'Finance Engine', 'Chart.js Views', 'JSON / CSV'],
    repoUrl: 'https://github.com/Nathan00yiu/ledgerflowv2',
    demoUrl: 'https://nathan00yiu.github.io/ledgerflowv2/',
    demoLabel: 'Live app',
    previewImage: publicAsset('previews/ledgerflow.png'),
    schematicTheme: 'finance',
  },
  {
    id: 'runlog',
    title: 'RunLog: Running Tracker & Route Planner',
    repoName: 'Runlog_app',
    subtitle: 'Leaflet and CARTO route plotting with private Google Drive sync',
    role: 'Frontend Engineer',
    category: 'Web Apps',
    primaryLanguage: 'JavaScript',
    keyMetric: 'Drive API',
    keyMetricUnit: 'zero-backend cloud sync',
    summary:
      'A static running log and route planner built on Leaflet and CARTO basemaps, tracking pace and weekly goals locally while syncing backups through your own Google Drive.',
    problem:
      'Syncing personal running history across devices normally requires maintaining a database and auth server. Using the user’s private Google Drive appDataFolder removes the backend completely.',
    outcomes: [
      'Split map plotting, run history, saved routes, and settings into modular browser views and service files.',
      'Wired Leaflet interactions over CARTO basemaps to sketch routes, track running pace, and log weekly distance goals.',
      'Connected Google OAuth 2.0 to the Drive appDataFolder scope for private cross-device backup and restore.',
    ],
    techStack: ['JavaScript', 'Leaflet.js', 'CARTO Basemaps', 'Google OAuth 2.0', 'Google Drive API'],
    platforms: ['Web App', 'GitHub Pages'],
    specs: [
      { term: 'Mapping', value: 'Leaflet.js & CARTO Basemaps API' },
      { term: 'Cloud Sync', value: 'Google Drive API (appDataFolder) & localStorage' },
      { term: 'Hosting', value: 'GitHub Pages static deployment' },
    ],
    pipeline: ['CARTO Map', 'Route Builder', 'Local Metrics', 'Drive Sync'],
    repoUrl: 'https://github.com/Nathan00yiu/Runlog_app',
    demoUrl: 'https://nathan00yiu.github.io/Runlog_app/',
    demoLabel: 'Live app',
    previewImage: publicAsset('previews/runlog.png'),
    schematicTheme: 'map',
  },
  {
    id: 'bluepeak-gymlog',
    title: 'BluePeak GymLog',
    repoName: 'Gymlog_app',
    subtitle: 'Fast workout logger with reusable split templates and a rest timer',
    role: 'Frontend Engineer',
    category: 'Web Apps',
    primaryLanguage: 'JavaScript',
    keyMetric: 'Zero-auth',
    keyMetricUnit: 'local training history',
    summary:
      'A lightweight mobile workout tracker for saving reusable split templates, logging sets during active sessions, and reviewing training volume without signing into an account.',
    problem:
      'Logging weight and reps between sets should take two taps on a phone—not fight login walls, slow sync spinners, or bloated menus.',
    outcomes: [
      'Built fast logging for weight, reps, completed sets, session timer, exercise swaps, and a built-in rest countdown.',
      'Included starter splits plus custom training templates stored locally in the browser for repeat workouts.',
      'Added completed session summaries, automatic training volume totals, and saved light or dark themes.',
    ],
    techStack: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'localStorage'],
    platforms: ['Web App'],
    specs: [
      { term: 'Storage', value: 'Client-side localStorage persistence' },
      { term: 'Features', value: 'Templates, active session timer, volume history' },
    ],
    pipeline: ['Split Template', 'Active Session', 'Rest Timer', 'Volume Log'],
    repoUrl: 'https://github.com/Nathan00yiu/Gymlog_app',
    demoUrl: 'https://nathan00yiu.github.io/Gymlog_app/',
    demoLabel: 'Live app',
    previewImage: publicAsset('previews/bluepeak-gymlog.png'),
    schematicTheme: 'gym',
  },
];

// Tier B: 4 Research, ETL & Firmware Repositories (Compact Filterable Ledger)
export const LEDGER_PROJECTS: ProjectItem[] = [
  {
    id: 'caltech-101',
    title: 'Caltech-101 Zero-Shot & Fine-Tuned Classification',
    subtitle: 'Transfer learning evaluation on OpenCLIP ViT-B/16 (LAION-400M)',
    role: 'Research Engineer',
    category: 'AI & Vision',
    primaryLanguage: 'Python',
    keyMetric: '101 classes',
    keyMetricUnit: '~9,146 images tested',
    summary:
      'A controlled comparison of zero-shot inference against fine-tuned OpenCLIP ViT-B/16 (LAION-400M) across all 101 Caltech-101 object categories (~9,146 images).',
    problem:
      'Pretrained vision-language models look strong out of the box, so I wanted clean splits measuring exactly how much fine-tuning actually improves accuracy over zero-shot baselines.',
    outcomes: [
      'Ran standardized OpenCLIP ViT-B/16 evaluation loops across 101 object categories (~9,146 images).',
      'Built controlled fine-tuning experiments in PyTorch and Google Colab to compare adaptation gains under identical splits.',
    ],
    techStack: ['PyTorch', 'OpenCLIP', 'ViT-B/16', 'LAION-400M', 'Google Colab'],
    platforms: ['PyTorch', 'Google Colab'],
    specs: [
      { term: 'Backbone', value: 'OpenCLIP ViT-B/16 (LAION-400M)' },
      { term: 'Dataset Scope', value: 'Caltech-101, 101 categories (~9,146 images)' },
      { term: 'Environment', value: 'PyTorch, Python, Google Colab' },
    ],
    pipeline: ['Caltech-101 Split', 'ViT-B/16 Zero-Shot', 'Fine-Tune Pass', 'Eval Protocol'],
    repoUrl: 'https://github.com/Nathan00yiu',
    repoIsProfileOnly: true,
    schematicTheme: 'vision',
  },
  {
    id: 'robotic-car-firmware',
    title: 'Microprocessor Control & Robotic Car Firmware',
    subtitle: 'Closed-loop AVR firmware in C/C++ for the ATmega328P',
    role: 'Embedded Engineer',
    category: 'Systems & 3D',
    primaryLanguage: 'C/C++',
    keyMetric: 'ATmega328P',
    keyMetricUnit: 'closed-loop C/C++ MCU',
    summary:
      'Low-level C/C++ firmware for ATmega328P (Arduino) microcontrollers handling sensor polling, navigation decisions, and real-time PWM motor actuation.',
    problem:
      'Small AVR microcontrollers leave almost no memory or CPU headroom, so sensor reads and motor PWM corrections have to run in a tight, predictable control loop.',
    outcomes: [
      'Wrote low-level C/C++ control firmware directly for ATmega328P microcontroller hardware.',
      'Closed the loop between live sensor readings and PWM motor actuation for steady real-time steering.',
    ],
    techStack: ['C/C++', 'ATmega328P', 'AVR Arduino', 'Microcontrollers'],
    platforms: ['Embedded Hardware'],
    specs: [
      { term: 'Target MCU', value: 'ATmega328P (AVR Arduino)' },
      { term: 'Language', value: 'C / C++' },
      { term: 'Subsystems', value: 'Motor actuation & sensor feedback integration' },
    ],
    pipeline: ['Sensor Polling', 'Control Logic', 'PWM Actuation', 'Feedback Loop'],
    repoUrl: 'https://github.com/Nathan00yiu',
    repoIsProfileOnly: true,
    schematicTheme: 'mcu',
  },
  {
    id: 'jobsdb-scraper',
    title: 'DataScrapingOnJobsDB',
    repoName: 'DataScrapingOnJobsDB',
    subtitle: 'Python collector for structured Hong Kong job listings',
    role: 'Data Engineer',
    category: 'Data & Tools',
    primaryLanguage: 'Python',
    keyMetric: 'ETL',
    keyMetricUnit: 'structured job collector',
    summary:
      'Python extraction scripts under Nathan00yiu/DataScrapingOnJobsDB that collect Hong Kong job postings from JobsDB into clean tabular datasets.',
    problem:
      'Market analysis breaks when raw scraped pages change shape or mix formatting. This collector pulls repeatable, structured job records ready for downstream SQLite builds.',
    outcomes: [
      'Automated listing extraction and cleaning to feed structured datasets directly into JobsDB HK Market Intelligence.',
    ],
    techStack: ['Python', 'Web Scraping', 'JobsDB', 'Data Collection'],
    platforms: ['Python Pipeline'],
    specs: [
      { term: 'Source', value: 'JobsDB Hong Kong listings' },
      { term: 'Output', value: 'Structured tabular job-posting records' },
    ],
    pipeline: ['Fetch Listings', 'Parse Fields', 'Clean Records', 'Export Dataset'],
    repoUrl: 'https://github.com/Nathan00yiu/DataScrapingOnJobsDB',
    schematicTheme: 'data',
  },
  {
    id: 'cantonese-converting',
    title: 'cantonese_converting',
    repoName: 'cantonese_converting',
    subtitle: 'Open-source Python utility for Cantonese text conversion',
    role: 'Developer',
    category: 'Data & Tools',
    primaryLanguage: 'Python',
    keyMetric: 'NLP',
    keyMetricUnit: 'Cantonese text utility',
    summary:
      'A small open-source Python utility on GitHub (Nathan00yiu/cantonese_converting) for normalizing and converting Cantonese text inside local NLP workflows.',
    problem:
      'Hong Kong text datasets mix Cantonese phrasing and written standards, so having a standalone conversion helper keeps downstream preprocessing scripts clean.',
    outcomes: [
      'Published and maintained as a lightweight open-source Python utility ready to drop into Cantonese text pipelines.',
    ],
    techStack: ['Python', 'Cantonese', 'Text Processing'],
    platforms: ['Python Utility'],
    specs: [
      { term: 'Domain', value: 'Cantonese language & text processing' },
      { term: 'Repository', value: 'github.com/Nathan00yiu/cantonese_converting' },
    ],
    pipeline: ['Source Text', 'Normalization', 'Conversion Rules', 'Output Text'],
    repoUrl: 'https://github.com/Nathan00yiu/cantonese_converting',
    schematicTheme: 'audit',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Research Assistant',
    organization: 'Hong Kong Metropolitan University',
    location: 'Hong Kong',
    period: '2026 to Present',
    summary:
      'Working on applied data science and AI research, model evaluation workflows, and university web maintenance.',
    highlights: [
      'Preprocessed datasets and ran model evaluation experiments for applied data science and AI studies.',
      'Wrote and maintained reusable evaluation scripts alongside clear technical documentation.',
      'Partnered with faculty and fellow researchers to build ML pipelines and analyze results for upcoming papers.',
      'Maintained the HKMU website across WordPress, HTML, CSS, and JavaScript for ongoing updates and features.',
    ],
    focusAreas: ['Python', 'Data Science', 'AI Evaluation', 'Web Maintenance'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Science (Hons) in Data Science and Artificial Intelligence',
    institution: 'Hong Kong Metropolitan University',
    status: 'Completed',
  },
  {
    degree: 'Higher Diploma in Electronic and Information Engineering',
    institution: 'The Hong Kong Polytechnic University',
    status: 'Completed',
  },
];

export const LANGUAGES: LanguageItem[] = [
  { name: 'Cantonese', level: 'Native' },
  { name: 'Mandarin', level: 'Fluent' },
  { name: 'English', level: 'Professional' },
];

export const CAPABILITY_DOMAINS: CapabilityDomain[] = [
  {
    index: '01',
    title: 'Deep learning & vision models',
    description:
      'Repeatable PyTorch training, zero-shot benchmarks, and multimodal fusion across multi-domain image datasets.',
    skills: [
      'Transformer Models (ViT-B/16)',
      'Multimodal Vision-Language Fusion',
      'CLIP (OpenCLIP)',
      'DINOv2',
      'Zero-Shot Classification',
      'Transfer Learning',
      'Linear Discriminant Analysis (LDA)',
    ],
  },
  {
    index: '02',
    title: 'Frameworks & data science',
    description: 'GPU training pipelines, classical ML analysis, and interactive browser charts.',
    skills: [
      'PyTorch & CUDA',
      'Hugging Face Tools / Spaces',
      'OpenCV',
      'Scikit-learn',
      'NumPy & Pandas',
      'Leaflet.js & Tailwind CSS',
    ],
  },
  {
    index: '03',
    title: 'Web & cloud integration',
    description:
      'Browser apps that work offline with local persistence, interactive maps, and private OAuth cloud backups.',
    skills: [
      'JavaScript (ES6+) & TypeScript',
      'HTML5 & CSS3',
      'Google OAuth 2.0 & Drive API',
      'CARTO Basemaps API',
      'localStorage & PWA Service Workers',
      'GitHub Pages Deployment',
    ],
  },
  {
    index: '04',
    title: 'DevOps, tools & architecture',
    description:
      'Containerized environments, automated CI checks, SQLite pipelines, and modular frontend code.',
    skills: [
      'Docker & CI/CD',
      'Git / GitHub',
      'REST APIs & SQLite',
      'Python & C/C++',
      'Unit Testing',
      'Modular Frontend Architecture',
      'Agile / Scrum Workflows',
    ],
  },
  {
    index: '05',
    title: 'Hardware & embedded systems',
    description:
      'Low-level microcontroller firmware translating live sensor inputs into real-time PWM motor control.',
    skills: [
      'ATmega328P Microcontrollers',
      'AVR Arduino',
      'Sensor Feedback Integration',
      'Real-Time Motor Control',
    ],
  },
];
