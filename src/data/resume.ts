export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  repoUrl: string;
  liveUrl?: string;
  visibility: 'PUBLIC' | 'PRIVATE';
  language: string;
  year: string;
  accent: string;
  highlights: string[];
  stack: string[];
}

export interface TimelineItem {
  period: string;
  role: string;
  org: string;
  location: string;
  summary: string;
  isPlaceholder?: boolean;
}

export interface SkillGroup {
  category: string;
  items: Array<{ name: string; level: number }>;
}

export const RESUME_PROFILE = {
  fullName: 'Tanishq Koul',
  handle: 'koul-koul',
  headline: 'Full-Stack & AI Security Builder',
  subheadline:
    'Building intelligent cybersecurity systems, fast interactive web apps, and motion-driven user experiences.',
  age: 'Add your age',
  location: 'Add your city, country',
  availability: 'Open to opportunities & collaborations',
  email: 'krishkoul08@gmail.com',
  githubUrl: 'https://github.com/koul-koul',
  linkedinUrl: '',
  summary:
    'Developer focused on practical full-stack software and AI-driven security tooling. Passionate about clean architecture, responsive interfaces, and shipping projects from idea to deployment. Edit this bio anytime inside src/data/resume.ts.',
  isSummaryPlaceholder: true,
};

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'nexora',
    title: 'NEXORA',
    tagline: 'AI-Based Cybersecurity Defense System',
    description:
      'End-to-end threat detection platform that collects device logs, flags threats using rules, trie pattern matching, and Isolation Forest anomaly detection, correlates incidents into attack graphs, and visualizes alerts in a React dashboard.',
    repoUrl: 'https://github.com/koul-koul/NEXORA',
    visibility: 'PUBLIC',
    language: 'Python',
    year: '2026',
    accent: '#22d3ee',
    highlights: [
      'Log ingestion, normalization, rule engine & trie pattern matching',
      'Isolation Forest anomaly detection & attack graph correlation',
      'FastAPI backend with JWT/RBAC auth and PostgreSQL 16 storage',
      'React + Tailwind CSS dashboard with D3/Cytoscape graph views',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'React', 'Tailwind CSS', 'D3 / Cytoscape'],
  },
  {
    id: 'fc-mobile-hub',
    title: 'FC Mobile Hub',
    tagline: 'Player Card & Rank-Up Position Finder',
    description:
      'Interactive FC Mobile player card explorer featuring 147+ cards across 39 events, diacritic-insensitive search, rank-up alternate position matching (Green R1 to Gold R5), bespoke event card art, live SVG pitch simulator, and bulk JSON/CSV importing.',
    repoUrl: 'https://github.com/koul-koul/fc-mobile-website',
    liveUrl: 'https://koul-koul.github.io/fc-mobile-website/',
    visibility: 'PUBLIC',
    language: 'TypeScript',
    year: '2026',
    accent: '#10b981',
    highlights: [
      'Rank-up alternate position matching with live OVR simulator',
      'Custom SVG event card art, 3D holographic tilt & Framer Motion',
      'Diacritic-insensitive alias search & multi-filter engine',
      'Open-source (MIT) with automated GitHub Pages deployment',
    ],
    stack: ['TypeScript', 'React', 'Vite', 'Framer Motion', 'GitHub Actions', 'GitHub Pages'],
  },
  {
    id: 'stream-clipper',
    title: 'Stream Clipper',
    tagline: 'Chat-Spike Detector & Vertical Reel Pipeline',
    description:
      'Automated Python + FFmpeg video clipping pipeline that downloads permitted YouTube or Twitch VODs and live chat replays via yt-dlp, detects chat-velocity hype spikes (with audio-energy fallback), renders 1080×1920 9:16 Reels, and queues approved clips for Instagram Graph API publishing.',
    repoUrl: 'https://github.com/koul-koul/stream-clipper',
    visibility: 'PUBLIC',
    language: 'Python',
    year: '2026',
    accent: '#8b5cf6',
    highlights: [
      'Sliding-window chat-velocity spike detection with cooldown merging',
      'FFmpeg 9:16 blurred-fill & center-crop Reel rendering (-10s/+10s)',
      'YouTube live chat replay parser + audio loudness fallback detector',
      'Dry-run-first official Instagram Graph API publishing pipeline',
    ],
    stack: ['Python', 'FFmpeg', 'yt-dlp', 'Instagram Graph API', 'JSON / CSV'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend & Motion',
    items: [
      { name: 'React & TypeScript', level: 88 },
      { name: 'Vite / HTML / CSS', level: 90 },
      { name: 'Framer Motion & UI Craft', level: 84 },
      { name: 'Tailwind CSS', level: 80 },
    ],
  },
  {
    category: 'Backend & AI Security',
    items: [
      { name: 'Python & FastAPI', level: 85 },
      { name: 'Anomaly Detection & Graphs', level: 78 },
      { name: 'PostgreSQL & Auth (JWT)', level: 76 },
      { name: 'Docker & Git Workflows', level: 82 },
    ],
  },
];

export const EXPERIENCE_ITEMS: TimelineItem[] = [
  {
    period: '2026 — Present',
    role: 'Add your role or internship title',
    org: 'Add company / organization',
    location: 'Add location',
    summary:
      'Replace this slot with your real work experience, internships, freelance projects, or club leadership roles.',
    isPlaceholder: true,
  },
  {
    period: '2025 — 2026',
    role: 'Collaborative Systems Builder',
    org: 'NEXORA & Independent Projects',
    location: 'Remote / GitHub',
    summary:
      'Contributed to full-stack engineering across Python/FastAPI security systems, database schemas, and interactive React web applications hosted on GitHub.',
    isPlaceholder: false,
  },
];

export const EDUCATION_ITEMS: TimelineItem[] = [
  {
    period: 'Add years (e.g. 2023 — 2027)',
    role: 'Add your degree / qualification',
    org: 'Add your school / university',
    location: 'Add city',
    summary:
      'Include your major, CGPA/percentage, relevant coursework, or notable achievements here.',
    isPlaceholder: true,
  },
];
