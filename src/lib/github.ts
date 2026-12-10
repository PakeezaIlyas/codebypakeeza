import "server-only";
import { cacheLife } from "next/cache";
import contributionSnapshot from "@/data/contributions.snapshot.json";
import { site } from "@/data/portfolio";

export type Repo = {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  url: string;
  homepage: string | null;
  pushedAt: string;
};

export type ContributionDay = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

export type GitHubData = {
  live: boolean;
  fetchedAt: string;
  followers: number;
  following: number;
  publicRepos: number;
  stars: number;
  forks: number;
  contributionsLastYear: number | null;
  repos: Repo[];
  weeks: ContributionDay[][];
};

/** Snapshot verified on 8 Dec 2026; used when GitHub is unreachable or rate-limited. */
const snapshot: GitHubData = {
  live: false,
  fetchedAt: "2026-12-08T00:00:00.000Z",
  followers: 2,
  following: 2,
  publicRepos: 11,
  stars: 1,
  forks: 0,
  contributionsLastYear: 8,
  weeks: contributionSnapshot as ContributionDay[][],
  repos: [
    { name: "KcWeb", description: "Luxury storefront with online checkout and a full admin panel.", language: "TypeScript", stars: 0, forks: 0, url: `${site.github}/KcWeb`, homepage: null, pushedAt: "2026-12-08T00:00:00Z" },
    { name: "Website", description: "Trade with Shoaib: live trading-education website.", language: "CSS", stars: 1, forks: 0, url: `${site.github}/Website`, homepage: "http://tradewithshoaibfx.com/", pushedAt: "2026-11-26T00:00:00Z" },
    { name: "humaproject", description: "Fully responsive and modern web project.", language: null, stars: 0, forks: 0, url: `${site.github}/humaproject`, homepage: null, pushedAt: "2026-11-18T00:00:00Z" },
    { name: "BMI_Calculator", description: "Body Mass Index calculator app built with Flutter.", language: "Dart", stars: 0, forks: 0, url: `${site.github}/BMI_Calculator`, homepage: null, pushedAt: "2026-07-03T00:00:00Z" },
    { name: "Calculator_App", description: "Flutter calculator for simple and complex calculations.", language: "Dart", stars: 0, forks: 0, url: `${site.github}/Calculator_App`, homepage: null, pushedAt: "2026-07-01T00:00:00Z" },
    { name: "PetCareApp", description: "Android app for pet owners and veterinarians.", language: "Kotlin", stars: 0, forks: 0, url: `${site.github}/PetCareApp`, homepage: null, pushedAt: "2026-05-13T00:00:00Z" },
    { name: "Trading_AcademyWebsite", description: "Educational platform for trading courses.", language: "PHP", stars: 0, forks: 0, url: `${site.github}/Trading_AcademyWebsite`, homepage: null, pushedAt: "2026-05-13T00:00:00Z" },
    { name: "Watches-Website", description: "Online store for premium watches.", language: "PHP", stars: 0, forks: 0, url: `${site.github}/Watches-Website`, homepage: null, pushedAt: "2026-05-13T00:00:00Z" },
    { name: "Exdoria", description: "Responsive PHP & MySQL services platform.", language: "PHP", stars: 0, forks: 0, url: `${site.github}/Exdoria`, homepage: null, pushedAt: "2025-12-16T00:00:00Z" },
    { name: "tradewebsite", description: null, language: null, stars: 0, forks: 0, url: `${site.github}/tradewebsite`, homepage: null, pushedAt: "2025-09-20T00:00:00Z" },
    { name: "Calculator", description: "Web calculator in HTML, CSS and JavaScript.", language: "JavaScript", stars: 0, forks: 0, url: `${site.github}/Calculator`, homepage: "https://pakeezailyas.github.io/Calculator/pakeeza.html", pushedAt: "2025-03-06T00:00:00Z" },
  ],
};

const headers: HeadersInit = {
  Accept: "application/vnd.github+json",
  "User-Agent": "portfolio-site",
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
};

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`${url} → ${res.status}`);
  return res.json() as Promise<T>;
}

/** Parses GitHub's public contributions calendar HTML. */
async function fetchContributions(user: string) {
  const res = await fetch(`https://github.com/users/${user}/contributions`, {
    headers: { "User-Agent": "portfolio-site" },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`contributions → ${res.status}`);
  const html = await res.text();

  const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in the last year/);
  const total = totalMatch ? Number(totalMatch[1].replace(/,/g, "")) : null;

  // tooltip id → count
  const counts = new Map<string, number>();
  for (const m of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const n = m[2].match(/^(\d+)/);
    counts.set(m[1], n ? Number(n[1]) : 0);
  }

  const days: ContributionDay[] = [];
  for (const m of html.matchAll(/<td[^>]*data-date="([\d-]+)"[^>]*>/g)) {
    const tag = m[0];
    const id = tag.match(/id="([^"]+)"/)?.[1] ?? "";
    const level = Number(tag.match(/data-level="(\d)"/)?.[1] ?? 0) as ContributionDay["level"];
    days.push({ date: m[1], count: counts.get(id) ?? (level > 0 ? 1 : 0), level });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));

  // Group into weeks starting Sunday.
  const weeks: ContributionDay[][] = [];
  for (const d of days) {
    const dow = new Date(`${d.date}T00:00:00Z`).getUTCDay();
    if (dow === 0 || weeks.length === 0) weeks.push([]);
    weeks[weeks.length - 1].push(d);
  }
  return { total, weeks };
}

type ApiUser = { followers: number; following: number; public_repos: number };
type ApiRepo = {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  homepage: string | null;
  pushed_at: string;
  fork: boolean;
};

/**
 * Live GitHub data, cached and revalidated every few hours. Each source fails
 * independently and falls back to the verified snapshot.
 */
export async function getGitHubData(): Promise<GitHubData> {
  "use cache";
  cacheLife("hours");

  const user = site.githubUser;
  const [profile, repos, contrib] = await Promise.allSettled([
    fetchJson<ApiUser>(`https://api.github.com/users/${user}`),
    fetchJson<ApiRepo[]>(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`),
    fetchContributions(user),
  ]);

  const data: GitHubData = { ...snapshot, fetchedAt: new Date().toISOString() };

  if (profile.status === "fulfilled") {
    data.live = true;
    data.followers = profile.value.followers;
    data.following = profile.value.following;
    data.publicRepos = profile.value.public_repos;
  }

  if (repos.status === "fulfilled") {
    data.live = true;
    // Keep curated languages for repos GitHub mis-detects (e.g. Flutter → C++).
    const known = new Map(snapshot.repos.map((r) => [r.name, r]));
    data.repos = repos.value
      .filter((r) => !r.fork)
      .map((r) => ({
        name: r.name,
        description: r.description ?? known.get(r.name)?.description ?? null,
        language: known.get(r.name)?.language ?? r.language,
        stars: r.stargazers_count,
        forks: r.forks_count,
        url: r.html_url,
        homepage: r.homepage || known.get(r.name)?.homepage || null,
        pushedAt: r.pushed_at,
      }));
    data.stars = data.repos.reduce((s, r) => s + r.stars, 0);
    data.forks = data.repos.reduce((s, r) => s + r.forks, 0);
  }

  if (contrib.status === "fulfilled" && contrib.value.weeks.length > 0) {
    data.weeks = contrib.value.weeks;
    if (contrib.value.total !== null) data.contributionsLastYear = contrib.value.total;
  }

  return data;
}
