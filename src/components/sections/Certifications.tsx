import { FaMeta } from "react-icons/fa6";
import { SiCoursera, SiGooglecloud } from "react-icons/si";
import { LuArrowUpRight, LuAward, LuBadgeCheck } from "react-icons/lu";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { GlowCard, TiltCard } from "@/components/motion/TiltCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications, type Certificate } from "@/data/portfolio";

const issuerIcon = {
  Meta: FaMeta,
  "Google Cloud": SiGooglecloud,
  "Coursera Project Network": SiCoursera,
  HiSkyTech: LuAward,
} as const;

export function Certifications() {
  const featured = certifications.filter((c) => c.featured);
  const rest = certifications.filter((c) => !c.featured);
  const dated = certifications.filter((c) => !Number.isNaN(Date.parse(c.date)));
  const sortedDates = [...dated].sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
  const earliestDate = sortedDates[0]?.date;
  const latestDate = sortedDates.at(-1)?.date;
  const verifiable = certifications.filter((c) => c.verify.startsWith("http")).length;

  return (
    <section id="certifications" className="section-y relative scroll-mt-24">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-full bg-[radial-gradient(ellipse_at_80%_20%,rgba(0,207,255,0.07),transparent_55%)]" />
      <div className="container-x">
        <SectionHeading
          index="06"
          eyebrow="Certifications"
          title="Credentials you can *verify* in *one* *click.*"
          intro={`${certifications.length} certificates from Meta, Google Cloud, Coursera and HiSkyTech. Online credentials link to their official Coursera verification page.`}
        />

        <div className="grid gap-5 lg:grid-cols-2">
          {featured.map((c, i) => (
            <Reveal key={c.verify} delay={i * 0.1}>
              <FeaturedCert cert={c} />
            </Reveal>
          ))}
        </div>

        <RevealGroup className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
          {rest.map((c) => {
            const Icon = issuerIcon[c.issuer];
            return (
              <RevealItem key={c.verify}>
                <a href={c.verify} target="_blank" rel="noopener noreferrer" className="group block h-full rounded-3xl">
                  <GlowCard className="flex h-full flex-col p-6 transition-transform duration-500 group-hover:-translate-y-1">
                    <div className="relative flex items-center justify-between">
                      <span className="grid h-10 w-10 place-items-center rounded-xl border border-line-strong bg-accent/[0.06] text-accent">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <LuArrowUpRight
                        className="h-5 w-5 text-fg-3 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        aria-hidden
                      />
                    </div>
                    <h3 className="relative mt-5 font-display text-lg font-semibold leading-snug tracking-tight text-fg">
                      {c.title}
                    </h3>
                    <p className="relative mt-auto flex items-center justify-between pt-5 font-ui text-xs text-fg-3">
                      <span>{c.issuer}</span>
                      <span>{c.date}</span>
                    </p>
                    <span className="sr-only">{c.verify.startsWith("http") ? "Verify certificate on Coursera" : "View certificate"}</span>
                  </GlowCard>
                </a>
              </RevealItem>
            );
          })}
          <RevealItem className="lg:col-span-2">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-accent/30 bg-gradient-to-br from-accent/[0.14] via-ink-800 to-ink-900 p-6">
              <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/20 blur-3xl" />
              <LuBadgeCheck className="relative h-8 w-8 text-accent" aria-hidden />
              <div className="relative mt-6">
                <p className="font-display text-5xl font-semibold tracking-tight text-fg">{certifications.length}</p>
                <p className="mt-2 text-sm leading-relaxed text-fg-2">
                  certificates in total. {verifiable} online credentials earned {earliestDate} – {latestDate}, verifiable on Coursera, plus two HiSkyTech course certificates.
                </p>
              </div>
            </div>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}

function FeaturedCert({ cert }: { cert: Certificate }) {
  const Icon = issuerIcon[cert.issuer];
  return (
    <TiltCard max={4} className="h-full overflow-hidden p-8 md:p-10">
      <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/15 blur-3xl" />
      <Icon aria-hidden className="absolute -bottom-6 -right-4 h-40 w-40 text-accent/[0.05]" />
      <div className="relative flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-ink-950 shadow-[0_0_30px_-4px_rgba(0,207,255,0.8)]">
          <Icon className="h-6 w-6" aria-hidden />
        </span>
        <div>
          <p className="font-ui text-sm font-medium text-fg">{cert.issuer}</p>
          <p className="font-ui text-xs text-fg-3">Issued {cert.date}</p>
        </div>
        <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-success/30 bg-success/10 px-3 py-1 font-ui text-xs text-success">
          <LuBadgeCheck className="h-3.5 w-3.5" aria-hidden /> Verified
        </span>
      </div>
      <h3 className="relative mt-8 font-display text-3xl font-semibold leading-tight tracking-tight text-fg">{cert.title}</h3>
      {cert.detail && <p className="relative mt-4 max-w-md leading-relaxed text-fg-2">{cert.detail}</p>}
      <a
        href={cert.verify}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative mt-8 inline-flex items-center gap-2 font-ui text-sm font-medium text-accent transition-colors hover:text-hover"
      >
        Verify credential
        <LuArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
        <span className="sr-only">: {cert.title}</span>
      </a>
    </TiltCard>
  );
}
