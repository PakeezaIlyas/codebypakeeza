import { LuAward, LuGraduationCap, LuHeart, LuLanguages, LuMapPin, LuSparkles } from "react-icons/lu";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { GlowCard } from "@/components/motion/TiltCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { about, achievements, education, interests, languages, site } from "@/data/portfolio";

export function About() {
  return (
    <section id="about" className="section-y relative scroll-mt-24">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="About"
          title="Engineering products end to end, *from* *schema* *to* *screen.*"
        />

        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div className="space-y-6">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className={i === 0 ? "text-xl leading-relaxed text-fg md:text-2xl md:leading-relaxed" : "text-lg leading-relaxed text-fg-2"}>
                  {p}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.2}>
              <div className="flex flex-wrap gap-3 pt-4">
                <Chip icon={<LuMapPin />} text={site.location} />
                <Chip icon={<LuGraduationCap />} text="BS Software Engineering" />
                <Chip icon={<LuSparkles />} text="Meta Android Developer" />
              </div>
            </Reveal>
          </div>

          <RevealGroup className="grid grid-cols-2 gap-4 self-start">
            {about.highlights.map((h) => (
              <RevealItem key={h.label}>
                <GlowCard className="h-full p-6 md:p-7">
                  <p className="relative font-display text-5xl font-semibold tracking-tight text-fg md:text-6xl">
                    <CountUp to={Number(h.value)} />
                    <span className="text-accent">.</span>
                  </p>
                  <p className="relative mt-3 text-sm leading-snug text-fg-2">{h.label}</p>
                </GlowCard>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        {/* Education + achievements */}
        <div className="mt-16 grid gap-5 md:mt-24 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <GlowCard className="h-full p-8 md:p-10">
              <IconBadge>
                <LuGraduationCap className="h-5 w-5" />
              </IconBadge>
              <h3 className="relative mt-6 font-ui text-xs uppercase tracking-[0.24em] text-fg-3">Education</h3>
              <ol className="relative mt-5 space-y-6 border-l border-line-strong pl-6">
                {education.map((e, i) => (
                  <li key={e.degree} className="relative">
                    <span
                      aria-hidden
                      className={`absolute -left-[29px] top-2 h-2.5 w-2.5 rounded-full ${i === 0 ? "bg-accent shadow-[0_0_10px_#00cfff]" : "bg-fg-3"}`}
                    />
                    <p className={i === 0 ? "font-display text-2xl font-semibold tracking-tight text-fg" : "font-display text-lg font-semibold tracking-tight text-fg"}>
                      {e.degree}
                    </p>
                    <p className={i === 0 ? "mt-1 text-lg text-accent" : "mt-0.5 text-accent-2"}>{e.school}</p>
                    <p className="mt-2 inline-flex items-center gap-2 rounded-full border border-line-strong px-3 py-1 font-ui text-xs text-fg-2">
                      {i === 0 && <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden />}
                      {e.period}
                    </p>
                  </li>
                ))}
              </ol>
            </GlowCard>
          </Reveal>

          <Reveal delay={0.1}>
            <GlowCard className="h-full p-8 md:p-10">
              <IconBadge>
                <LuAward className="h-5 w-5" />
              </IconBadge>
              <h3 className="relative mt-6 font-ui text-xs uppercase tracking-[0.24em] text-fg-3">Achievements</h3>
              <ul className="relative mt-5 space-y-4">
                {achievements.map((a) => (
                  <li key={a} className="flex gap-4 text-fg-2">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-accent shadow-[0_0_8px_#00cfff]" aria-hidden />
                    <span className="leading-relaxed">{a}</span>
                  </li>
                ))}
              </ul>
            </GlowCard>
          </Reveal>
        </div>

        {(languages.length > 0 || interests.length > 0) && (
          <div className={`mt-5 grid gap-5 ${languages.length > 0 && interests.length > 0 ? "md:grid-cols-2" : ""}`}>
            {languages.length > 0 && (
              <Reveal>
                <GlowCard className="h-full p-8">
                  <IconBadge>
                    <LuLanguages className="h-5 w-5" />
                  </IconBadge>
                  <h3 className="relative mt-6 font-ui text-xs uppercase tracking-[0.24em] text-fg-3">Languages</h3>
                  <ul className="relative mt-4 flex flex-wrap gap-2">
                    {languages.map((l) => (
                      <li key={l.name} className="rounded-full border border-line-strong px-4 py-1.5 text-fg">
                        {l.name}
                        {l.level && <span className="ml-2 text-fg-3">{l.level}</span>}
                      </li>
                    ))}
                  </ul>
                </GlowCard>
              </Reveal>
            )}
            {interests.length > 0 && (
              <Reveal delay={0.1}>
                <GlowCard className="h-full p-8">
                  <IconBadge>
                    <LuHeart className="h-5 w-5" />
                  </IconBadge>
                  <h3 className="relative mt-6 font-ui text-xs uppercase tracking-[0.24em] text-fg-3">Interests</h3>
                  <div className="relative mt-4 flex flex-wrap gap-2">
                    {interests.map((i) => (
                      <span key={i} className="rounded-full border border-line-strong px-3 py-1 text-sm text-fg-2">
                        {i}
                      </span>
                    ))}
                  </div>
                </GlowCard>
              </Reveal>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

function Chip({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 font-ui text-sm text-fg-2 [&_svg]:h-4 [&_svg]:w-4 [&_svg]:text-accent">
      {icon}
      {text}
    </span>
  );
}

export function IconBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative grid h-12 w-12 place-items-center rounded-2xl border border-line-strong bg-accent/[0.07] text-accent shadow-[inset_0_0_20px_-8px_rgba(0,207,255,0.6)]">
      {children}
    </span>
  );
}
