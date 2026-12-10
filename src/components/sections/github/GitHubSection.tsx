import { FaGithub } from "react-icons/fa6";
import { LuArrowUpRight, LuBookMarked, LuFlame, LuGitFork, LuStar, LuUsers } from "react-icons/lu";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { GlowCard } from "@/components/motion/TiltCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/portfolio";
import { getGitHubData } from "@/lib/github";
import { ContributionGraph } from "./ContributionGraph";
import { LanguageBars } from "./LanguageBars";

const langColor: Record<string, string> = {
  TypeScript: "#00cfff",
  PHP: "#39d5ff",
  Dart: "#7ae9ff",
  Kotlin: "#42e8ff",
  JavaScript: "#2bb8e0",
  CSS: "#1d8fb5",
  HTML: "#16708f",
};

export async function GitHubSection() {
  const gh = await getGitHubData();

  const langCounts = new Map<string, number>();
  for (const r of gh.repos) if (r.language) langCounts.set(r.language, (langCounts.get(r.language) ?? 0) + 1);
  const total = [...langCounts.values()].reduce((a, b) => a + b, 0) || 1;
  const languages = [...langCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({ name, count, pct: Math.round((count / total) * 100), color: langColor[name] ?? "#00cfff" }));

  const recent = [...gh.repos].sort((a, b) => b.pushedAt.localeCompare(a.pushedAt)).slice(0, 5);
  const days = gh.weeks.flat();
  const activeDays = days.filter((d) => d.count > 0).length;
  const fmt = (iso: string, opts: Intl.DateTimeFormatOptions) =>
    new Date(`${iso}T00:00:00Z`).toLocaleDateString("en", { ...opts, timeZone: "UTC" });

  const busiest = days.reduce<(typeof days)[number] | null>((best, d) => (!best || d.count > best.count ? d : best), null);
  const byMonth = new Map<string, number>();
  for (const d of days) byMonth.set(d.date.slice(0, 7), (byMonth.get(d.date.slice(0, 7)) ?? 0) + d.count);
  const topMonth = [...byMonth.entries()].sort((a, b) => b[1] - a[1])[0];
  let streak = 0;
  let run = 0;
  for (const d of days) {
    run = d.count > 0 ? run + 1 : 0;
    streak = Math.max(streak, run);
  }
  const insights = [
    {
      label: "Busiest day",
      value: busiest && busiest.count > 0 ? `${busiest.count} on ${fmt(busiest.date, { month: "short", day: "numeric" })}` : "—",
    },
    {
      label: "Most active month",
      value: topMonth && topMonth[1] > 0 ? `${fmt(`${topMonth[0]}-01`, { month: "long", year: "numeric" })}` : "—",
    },
    { label: "Longest streak", value: `${streak} day${streak === 1 ? "" : "s"}` },
  ];

  const stats = [
    { label: "Public repositories", value: gh.publicRepos, Icon: LuBookMarked },
    { label: "Contributions (last year)", value: gh.contributionsLastYear ?? 0, Icon: LuFlame },
    { label: "Active days (last year)", value: activeDays, Icon: FaGithub },
    { label: "Stars earned", value: gh.stars, Icon: LuStar },
    { label: "Followers", value: gh.followers, Icon: LuUsers },
    { label: "Languages used", value: languages.length, Icon: LuGitFork },
  ];

  return (
    <section id="github" className="section-y relative scroll-mt-24">
      <div className="container-x">
        <SectionHeading
          index="05"
          eyebrow="Open Source Activity"
          title="Building in *public* on *GitHub.*"
          intro="Live numbers pulled from GitHub and refreshed every few hours."
        />

        <RevealGroup className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {stats.map(({ label, value, Icon }) => (
            <RevealItem key={label}>
              <GlowCard className="h-full p-5 md:p-6">
                <Icon className="relative h-5 w-5 text-accent" aria-hidden />
                <p className="relative mt-5 font-display text-4xl font-semibold tracking-tight text-fg">
                  <CountUp to={value} />
                </p>
                <p className="relative mt-1.5 text-xs leading-snug text-fg-3">{label}</p>
              </GlowCard>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          <Reveal>
            <GlowCard className="h-full p-6 md:p-8">
              <div className="relative mb-6 flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-xl font-semibold tracking-tight text-fg">Contribution activity</h3>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 font-ui text-sm text-fg-2 transition-colors hover:text-accent"
                >
                  <FaGithub className="h-4 w-4" aria-hidden />@{site.githubUser}
                  <LuArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </a>
              </div>
              <div className="relative">
                <ContributionGraph weeks={gh.weeks} />
              </div>
              <dl className="relative mt-8 grid gap-3 border-t border-line pt-6 sm:grid-cols-3">
                {insights.map((i) => (
                  <div key={i.label} className="rounded-2xl border border-line bg-ink-950/40 px-5 py-4">
                    <dt className="font-ui text-xs uppercase tracking-[0.18em] text-fg-3">{i.label}</dt>
                    <dd className="mt-2 font-display text-lg font-semibold tracking-tight text-fg">{i.value}</dd>
                  </div>
                ))}
              </dl>
            </GlowCard>
          </Reveal>

          <Reveal delay={0.1}>
            <GlowCard className="h-full p-6 md:p-8">
              <h3 className="relative font-display text-xl font-semibold tracking-tight text-fg">Languages</h3>
              <p className="relative mt-1 text-sm text-fg-3">Primary language per repository</p>
              <div className="relative mt-6">
                <LanguageBars languages={languages} />
              </div>
            </GlowCard>
          </Reveal>
        </div>

        <Reveal className="mt-5">
          <GlowCard className="p-6 md:p-8">
            <h3 className="relative font-display text-xl font-semibold tracking-tight text-fg">Recently active repositories</h3>
            <ul className="relative mt-6 divide-y divide-line">
              {recent.map((r) => (
                <li key={r.name}>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-2 py-4 transition-colors md:grid md:grid-cols-[220px_1fr_auto] md:items-center md:gap-6"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <LuBookMarked className="h-4 w-4 shrink-0 text-fg-3 group-hover:text-accent" aria-hidden />
                      <span className="truncate font-mono text-[0.95rem] text-fg transition-colors group-hover:text-accent">
                        {r.name}
                      </span>
                    </span>
                    <span className="line-clamp-1 text-sm text-fg-3">{r.description ?? "—"}</span>
                    <span className="flex shrink-0 items-center gap-4 font-ui text-xs text-fg-2">
                      {r.language && (
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full" style={{ background: langColor[r.language] ?? "#00cfff" }} />
                          {r.language}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <LuStar className="h-3.5 w-3.5" aria-hidden />
                        {r.stars}
                      </span>
                      <span className="w-24 text-right text-fg-3">
                        {new Date(r.pushedAt).toLocaleDateString("en", { month: "short", year: "numeric", timeZone: "UTC" })}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </GlowCard>
        </Reveal>
      </div>
    </section>
  );
}
