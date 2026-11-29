export interface GitHubProfile {
  username: string;
  url: string;
  bio: string;
  publicRepos: number;
  followers: number;
  avatarUrl: string;
}

export interface Repo {
  id: string;
  name: string;
  language: string;
  stars: number;
  description: string;
  url: string;
  previewUrl?: string;
  previewImage?: string;
}

export interface SelectedWorkRepo extends Repo {
  rank: number;
  genre: string;
}

interface GitHubApiProfile {
  login: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  avatar_url: string;
}

interface GitHubApiRepo {
  id: number;
  name: string;
  language: string | null;
  stargazers_count: number;
  description: string | null;
  html_url: string;
}

export const staticProfile: GitHubProfile = {
  username: "lonely-v3n1x",
  url: "https://github.com/lonely-v3n1x",
  bio: "Full-stack & systems developer in Accra, Ghana — Next.js, TypeScript, Cloudflare Workers, C/C++ & ONNX/WASM. HND Computer Science (ATU).",
  publicRepos: 35,
  followers: 24,
  avatarUrl: "https://avatars.githubusercontent.com/u/48265597?v=4",
};

export const staticRepos: Repo[] = [
  {
    id: "blink",
    name: "blink",
    language: "TypeScript",
    stars: 0,
    description: "blink — production mobile data storefront for the Ghana market (Next.js, Cloudflare Workers, D1, WebAuthn & Paystack). Live on the web.",
    url: "https://blinkgh.app",
    previewUrl: "https://blinkgh.app",
  },
  {
    id: "quran-asr",
    name: "Quran ASR",
    language: "C",
    stars: 0,
    description: "Real-time, offline streaming Qur'anic recitation ASR in C99 + x86-64 AVX2/FMA assembly + ONNX Runtime, 6,236-ayah tracker, Tajwid tutor, and WASM PWA.",
    url: "https://github.com/lonely-v3n1x",
  },
  {
    id: "findme",
    name: "FindMe",
    language: "TypeScript",
    stars: 0,
    description: "FindMe — resolve GhanaPostGPS digital addresses into animated Leaflet maps with OSRM routing and live GPS tracking. Live on the web.",
    url: "https://gh-find-me-nu.vercel.app/",
    previewUrl: "https://gh-find-me-nu.vercel.app/",
    previewImage: "/findme-preview.jpg",
  },
  {
    id: "TUI_MusicPlayer",
    name: "TUI_MusicPlayer",
    language: "C++",
    stars: 0,
    description: "A terminal UI music player in C++17 with live FFTW3 stereo spectrum visualizer, beat glow, and embedded cover art.",
    url: "https://github.com/lonely-v3n1x/TUI_MusicPlayer",
    previewImage: "https://raw.githubusercontent.com/lonely-v3n1x/TUI_MusicPlayer/main/screenshot.png",
  },
  {
    id: "gitfetcher",
    name: "gitfetcher",
    language: "Python",
    stars: 0,
    description: "Neofetch for your GitHub profile — renders ANSI avatar art and live account stats side-by-side in the terminal.",
    url: "https://github.com/lonely-v3n1x/gitfetcher",
    previewImage: "https://raw.githubusercontent.com/lonely-v3n1x/gitfetcher/main/screenshot.png",
  },
  {
    id: "ELK_BLE-CONTROL",
    name: "ELK_BLE-CONTROL",
    language: "Python",
    stars: 1,
    description: "A Python Bluetooth Low Energy library that drives RGB LED strips from code — software you can literally see.",
    url: "https://github.com/lonely-v3n1x/ELK_BLE-CONTROL",
  },
];

export const selectedWorkRepos: SelectedWorkRepo[] = [
  { ...staticRepos[0], rank: 1, genre: "Web App" },
  { ...staticRepos[1], rank: 2, genre: "Systems / AI" },
  { ...staticRepos[2], rank: 3, genre: "Web App" },
  { ...staticRepos[3], rank: 4, genre: "Application" },
  { ...staticRepos[4], rank: 5, genre: "CLI Tool" },
  { ...staticRepos[5], rank: 6, genre: "IoT" },
];

export async function fetchGitHubData(): Promise<{
  profile: GitHubProfile;
  repos: Repo[];
}> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);

  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "yussifsare-portfolio",
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const [profileRes, reposRes] = await Promise.all([
      fetch("https://api.github.com/users/lonely-v3n1x", {
        headers,
        signal: controller.signal,
        next: { revalidate: 3600 },
      }),
      fetch(
        "https://api.github.com/users/lonely-v3n1x/repos?sort=updated&per_page=100",
        {
          headers,
          signal: controller.signal,
          next: { revalidate: 3600 },
        }
      ),
    ]);

    if (!profileRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API error: ${profileRes.status} ${reposRes.status}`);
    }

    const profileData = (await profileRes.json()) as GitHubApiProfile;
    const reposData = (await reposRes.json()) as GitHubApiRepo[];

    const profile: GitHubProfile = {
      username: profileData.login,
      url: profileData.html_url,
      bio: staticProfile.bio,
      publicRepos: profileData.public_repos,
      followers: profileData.followers,
      avatarUrl: profileData.avatar_url,
    };

    const repos: Repo[] = reposData.map((repo) => ({
      id: String(repo.id),
      name: repo.name,
      language: repo.language ?? "",
      stars: repo.stargazers_count,
      description: repo.description ?? "",
      url: repo.html_url,
    }));

    return { profile, repos };
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function getGitHubData(): Promise<{
  profile: GitHubProfile;
  repos: Repo[];
}> {
  try {
    return await fetchGitHubData();
  } catch {
    return { profile: staticProfile, repos: staticRepos };
  }
}
