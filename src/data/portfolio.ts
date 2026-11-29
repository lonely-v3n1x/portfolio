export type ProjectCategory = "Production" | "Systems" | "CLI & IoT";

export interface Project {
  id: string;
  rank: number;
  name: string;
  category: ProjectCategory;
  genre: string;
  language: string;
  languageTone: string;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  repoName?: string;
  previewImage?: string;
  stars?: number;
  privateRepo?: boolean;
}

export interface CapabilityPillar {
  code: string;
  title: string;
  summary: string;
  items: string[];
}

export interface ExperienceEntry {
  id: string;
  period: string;
  meta: string;
  title: string;
  note: string;
  tags: string[];
  active?: boolean;
}

export interface GitHubSnapshot {
  publicRepos: number;
  followers: number;
  yearlyCommits: number;
  starsByRepo: Record<string, number>;
}

export const PROFILE = {
  name: "Yussif Sare",
  username: "lonely-v3n1x",
  role: "Full-Stack & Systems Engineer",
  location: "Accra, Ghana",
  email: "sareyussif63@gmail.com",
  githubUrl: "https://github.com/lonely-v3n1x",
  bio: "Full-stack & systems developer in Accra, Ghana — shipping production web apps (Next.js, TypeScript, Cloudflare Workers) and native C/C++ + ONNX/WASM software. HND Computer Science at Accra Technical University.",
  avatarUrl: "/profile.jpg",
  publicRepos: 35,
  followers: 24,
  yearlyCommits: 250,
} as const;

export const TICKER_ITEMS = [
  "Next.js",
  "Cloudflare Workers",
  "C99 + AVX2",
  "ONNX + WASM",
  "GSAP",
  "React 19",
  "TypeScript",
  "Accra / GH",
] as const;

export const PROJECTS: Project[] = [
  {
    id: "blink",
    rank: 1,
    name: "blink",
    category: "Production",
    genre: "Edge Commerce",
    language: "TypeScript",
    languageTone: "var(--cobalt)",
    description:
      "Production mobile data storefront for the Ghana market — live Jehucal catalogue, pesewa-exact pricing, Paystack checkout, WebAuthn passkeys, and D1 order ledger.",
    highlights: [
      "Edge-deployed via OpenNext on Cloudflare Workers + D1",
      "Workers Rate Limiting per-IP and per-recipient phone",
      "Passwordless WebAuthn admin auth & full Vitest suite",
    ],
    stack: ["Next.js", "Cloudflare Workers", "D1", "WebAuthn", "Paystack"],
    liveUrl: "https://blinkgh.app",
    privateRepo: true,
  },
  {
    id: "quran-asr",
    rank: 2,
    name: "Quran ASR",
    category: "Systems",
    genre: "DSP & AI Engine",
    language: "C99 / C++",
    languageTone: "var(--acid)",
    description:
      "Real-time, 100% offline streaming Qur'anic recitation ASR on CPU — zipformer2 int8 ONNX engine, AVX2/FMA assembly filterbank (~0.35ms/chunk), 6,236-ayah Shazam tracker, Tajwid tutor, and offline WASM PWA.",
    highlights: [
      "Hand-written x86-64 AVX2/FMA FFT & mel kernels (src/fbank_avx2.S)",
      "6,236-ayah deterministic verse tracker & harakat/Tajwid analyzer",
      "Compiled C99 -> WebAssembly bridge + IndexedDB offline PWA",
    ],
    stack: ["C99", "x86-64 AVX2", "ONNX Runtime", "WebAssembly", "PWA"],
    privateRepo: true,
  },
  {
    id: "findme",
    rank: 3,
    name: "FindMe",
    category: "Production",
    genre: "Geo & Routing",
    language: "TypeScript",
    languageTone: "var(--cobalt)",
    description:
      "GhanaPostGPS digital address navigator — resolves codes like GA-141-2837 to animated maps with OSRM Drive/Walk/Bike routing, live GPS tracking, and reverse geocoding.",
    highlights: [
      "Instant GhanaPostGPS resolution + reverse-geocode 'What's My Address'",
      "OSRM routing with live distance, ETA, and arrival alerts",
      "Dark-mode map tiles, Web Share API, and deep links to Google/Apple/Waze",
    ],
    stack: ["Next.js", "TypeScript", "Leaflet", "Framer Motion", "OSRM"],
    liveUrl: "https://gh-find-me-nu.vercel.app/",
    previewImage: "/findme-preview.jpg",
    privateRepo: true,
  },
  {
    id: "tui-music-player",
    rank: 4,
    name: "TUI_MusicPlayer",
    category: "Systems",
    genre: "Native Audio TUI",
    language: "C++",
    languageTone: "var(--acid)",
    description:
      "Terminal music player with a live mirrored stereo FFT spectrum visualizer, beat glow, embedded cover-art rendering, and multi-format audio playback.",
    highlights: [
      "Real-time FFTW3 frequency-band spectrum & reactive beat glow",
      "FTXUI interactive TUI with click-to-play and theme modes",
      "Zero-GUI native playback for mp3, wav, and flac via miniaudio",
    ],
    stack: ["C++17", "CMake", "FFTW3", "FTXUI", "miniaudio"],
    repoUrl: "https://github.com/lonely-v3n1x/TUI_MusicPlayer",
    repoName: "TUI_MusicPlayer",
    previewImage: "https://raw.githubusercontent.com/lonely-v3n1x/TUI_MusicPlayer/main/screenshot.png",
  },
  {
    id: "gitfetcher",
    rank: 5,
    name: "gitfetcher",
    category: "CLI & IoT",
    genre: "CLI Tool",
    language: "Python",
    languageTone: "var(--red)",
    description:
      "Neofetch for GitHub profiles — renders ANSI avatar art and live account telemetry side-by-side straight in the terminal.",
    highlights: [
      "Terminal-native avatar rendering with configurable width",
      "Clean uv-managed Python CLI with automated test suite",
    ],
    stack: ["Python", "CLI", "uv", "GitHub API"],
    repoUrl: "https://github.com/lonely-v3n1x/gitfetcher",
    repoName: "gitfetcher",
    previewImage: "https://raw.githubusercontent.com/lonely-v3n1x/gitfetcher/main/screenshot.png",
  },
  {
    id: "elk-ble-control",
    rank: 6,
    name: "ELK_BLE-CONTROL",
    category: "CLI & IoT",
    genre: "Hardware / BLE",
    language: "Python",
    languageTone: "var(--red)",
    description:
      "Python Bluetooth Low Energy controller library that scans and drives ELK-BLEDOB RGB LED strips straight from code.",
    highlights: [
      "Direct BLE GATT protocol control for RGB color & scanning",
      "Software you can literally see — lightweight uv Python library",
    ],
    stack: ["Python", "BLE", "IoT", "Hardware"],
    repoUrl: "https://github.com/lonely-v3n1x/ELK_BLE-CONTROL",
    repoName: "ELK_BLE-CONTROL",
    stars: 1,
  },
];

export const CAPABILITIES: CapabilityPillar[] = [
  {
    code: "01",
    title: "Frontend & Motion",
    summary: "Responsive interfaces, GPU-composited choreography, and accessible controls.",
    items: ["React 19", "Next.js 16", "TypeScript", "GSAP & ScrollTrigger", "Framer Motion", "Canvas 2D", "Leaflet", "CSS Architecture"],
  },
  {
    code: "02",
    title: "Full-Stack & Edge",
    summary: "Low-latency serverless apps, payment flows, and edge persistence.",
    items: ["Cloudflare Workers", "OpenNext", "Cloudflare D1", "Paystack / Jehucal", "WebAuthn", "FastAPI", "Node.js", "REST & GraphQL"],
  },
  {
    code: "03",
    title: "Systems, DSP & AI",
    summary: "Native engines, SIMD optimization, audio signal processing, and offline ML.",
    items: ["C99 / C++17", "x86-64 AVX2/FMA", "ONNX Runtime", "WebAssembly", "FFTW3", "CMake / Make", "Python", "3D Point Cloud Labeling"],
  },
  {
    code: "04",
    title: "Linux & Craft",
    summary: "Reproducible builds, testing discipline, and terminal-first workflows.",
    items: ["Git & GitHub Actions", "Vitest", "Docker", "Bash / Shell", "Neovim", "Linux / Termux", "Accessibility (a11y)"],
  },
];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: "builder",
    period: "2026 — Present",
    meta: "Independent · Accra / Remote",
    title: "Full-Stack & Systems Builder",
    note: "Shipping production web apps (blinkgh.app, FindMe) and native C99/WASM audio-AI software (quran-asr). Open to Frontend, Full-Stack, or Systems roles.",
    tags: ["Available", "Remote", "Full-Stack", "Systems"],
    active: true,
  },
  {
    id: "revelo",
    period: "Aug — Oct 2026",
    meta: "Accra, Ghana",
    title: "Software Intern — Revelo Integrities Technology",
    note: "Built internal engineering tools and production utilities; specific deliverables confidential under NDA.",
    tags: ["Internship", "Internal Tools", "NDA"],
  },
  {
    id: "datamaker",
    period: "Jun 2024 — Dec 2025",
    meta: "Ghana",
    title: "AI Data Annotator — Datamaker Ghana",
    note: "Produced high-precision bounding boxes, semantic segmentation, and complex 3D Point Cloud (PCD) datasets for ML models. Certified Data Labeling Specialist (2023).",
    tags: ["ML Data", "3D PCD", "Certified"],
  },
  {
    id: "atu",
    period: "2025 — 2028",
    meta: "Expected · ATU",
    title: "HND Computer Science — Accra Technical University",
    note: "Level 200 coursework spanning full-stack web engineering (PHP/MySQL), Java OOP, and low-level computer systems.",
    tags: ["Computer Science", "ATU", "Level 200"],
  },
];

export const CERTIFICATIONS = ["Certified Data Labeling Specialist — Datamaker (2023)"] as const;

const STATIC_SNAPSHOT: GitHubSnapshot = {
  publicRepos: PROFILE.publicRepos,
  followers: PROFILE.followers,
  yearlyCommits: PROFILE.yearlyCommits,
  starsByRepo: { "ELK_BLE-CONTROL": 1 },
};

/** Server-side GitHub telemetry snapshot (ISR 1h). Never overrides curated bio or name. */
export async function getGitHubSnapshot(): Promise<GitHubSnapshot> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3500);
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "yussifsare-portfolio",
    };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${PROFILE.username}`, { headers, signal: controller.signal, next: { revalidate: 3600 } }),
      fetch(`https://api.github.com/users/${PROFILE.username}/repos?per_page=100&sort=updated`, { headers, signal: controller.signal, next: { revalidate: 3600 } }),
    ]);
    if (!userRes.ok || !reposRes.ok) return STATIC_SNAPSHOT;

    const user = (await userRes.json()) as { public_repos?: number; followers?: number };
    const repos = (await reposRes.json()) as Array<{ name: string; stargazers_count: number }>;
    const starsByRepo: Record<string, number> = { ...STATIC_SNAPSHOT.starsByRepo };
    for (const r of repos) if (r.stargazers_count > 0) starsByRepo[r.name] = r.stargazers_count;

    return {
      publicRepos: user.public_repos ?? STATIC_SNAPSHOT.publicRepos,
      followers: user.followers ?? STATIC_SNAPSHOT.followers,
      yearlyCommits: STATIC_SNAPSHOT.yearlyCommits,
      starsByRepo,
    };
  } catch {
    return STATIC_SNAPSHOT;
  } finally {
    clearTimeout(timeout);
  }
}
