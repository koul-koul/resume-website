export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  repoUrl: string;
  liveUrl?: string;
  videoUrl?: string;
  videoPosterUrl?: string;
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
  headline: 'AI-Assisted Builder & Motion Creator',
  subheadline: 'Using AI to ship apps, websites, and motion reels.',
  age: '21',
  location: 'Pune, Maharashtra, India',
  availability: 'Open to opportunities & collaborations',
  email: 'krishkoul08@gmail.com',
  githubUrl: 'https://github.com/koul-koul',
  linkedinUrl: '',
  photoUrl: '', // Drop your portrait at public/images/profile.jpg and set './images/profile.jpg'
  summary:
    'Final-year B.E. student from Pune turning ideas into working apps, websites, and promo reels with AI.',
  isSummaryPlaceholder: false,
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
    videoUrl: './videos/stream-clipper-reel.mp4',
    videoPosterUrl: './videos/stream-clipper-poster.png',
    visibility: 'PUBLIC',
    language: 'Python',
    year: '2026',
    accent: '#8b5cf6',
    highlights: [
      'Sliding-window chat + volume spike fusion with retention scoring',
      'FFmpeg 9:16 split-screen Reels with word-by-word karaoke captions',
      'YouTube & Twitch chat replay fetchers with 189 automated tests',
      'Built a 9:16 Remotion promo Reel (10–14× blur, −14 LUFS VO + SFX)',
    ],
    stack: ['Python', 'FFmpeg', 'yt-dlp', 'Remotion', 'OpenCV', 'Instagram Graph API'],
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
  {
    category: 'Motion, Media & AI',
    items: [
      { name: 'Remotion & SVG Motion', level: 82 },
      { name: 'FFmpeg & OpenCV QA', level: 84 },
      { name: 'TTS & Audio DSP (−14 LUFS)', level: 78 },
      { name: 'AI-Assisted Workflows', level: 88 },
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
    role: 'Independent Builder',
    org: 'NEXORA & Personal Projects',
    location: 'Remote / GitHub',
    summary:
      'Used AI workflows to build apps, websites, and motion reels hosted on GitHub.',
    isPlaceholder: false,
  },
];

export const EDUCATION_ITEMS: TimelineItem[] = [
  {
    period: '4th Year (Final Year)',
    role: 'Bachelor of Engineering (B.E.)',
    org: 'Sinhgad Institutes',
    location: 'Pune, Maharashtra, India',
    summary:
      'Currently in the fourth and final year of engineering, building full-stack software, AI security tooling, and programmatic video workflows alongside coursework.',
    isPlaceholder: false,
  },
];
