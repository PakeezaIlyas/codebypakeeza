import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { LuArrowUpRight, LuMail, LuMapPin } from "react-icons/lu";
import { SiLeetcode } from "react-icons/si";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { GlowCard } from "@/components/motion/TiltCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/portfolio";
import { ContactForm } from "./ContactForm";

const channels = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    Icon: LuMail,
    cta: "Send an email",
    accent: "text-accent",
  },
  {
    label: "WhatsApp",
    value: site.phone,
    href: site.whatsapp,
    Icon: FaWhatsapp,
    cta: "Start a chat",
    accent: "text-success",
  },
];

const profiles = [
  { label: "LinkedIn", value: "in/pakeeza-ilyas", href: site.linkedin, Icon: FaLinkedinIn },
  { label: "GitHub", value: `@${site.githubUser}`, href: site.github, Icon: FaGithub },
  { label: "LeetCode", value: "u/Pakeeza_Engineer", href: site.leetcode, Icon: SiLeetcode },
];

export function Contact() {
  return (
    <section id="contact" className="section-y relative scroll-mt-24 overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0 opacity-70" />
        <div className="absolute left-1/2 top-1/3 h-[60vh] w-[70vw] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(0,207,255,0.13),transparent_65%)] blur-2xl" />
      </div>
      <div className="container-x">
        <SectionHeading
          index="07"
          eyebrow="Contact"
          title="Have a project in mind? *Let's* *build* *it.*"
          intro="Whether it's a full-stack product, a mobile app or a role on your team, send a message, an email or a WhatsApp, whichever suits you."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.25fr] lg:gap-8">
          <div className="space-y-4">
            <RevealGroup className="space-y-4">
              {channels.map(({ label, value, href, Icon, cta, accent }) => (
                <RevealItem key={label}>
                  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="group block rounded-3xl">
                    <GlowCard className="flex items-center gap-5 p-6 transition-transform duration-500 group-hover:-translate-y-1">
                      <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-line-strong bg-ink-950/60">
                        <span className="absolute inset-0 animate-pulse-glow rounded-2xl bg-accent/10" aria-hidden />
                        <Icon className={`relative h-6 w-6 ${accent}`} aria-hidden />
                      </span>
                      <span className="relative min-w-0 flex-1">
                        <span className="block font-ui text-xs uppercase tracking-[0.2em] text-fg-3">{label}</span>
                        <span className="mt-1 block truncate font-display text-lg font-medium text-fg md:text-xl">{value}</span>
                        <span className="mt-1 block font-ui text-sm text-fg-2 transition-colors group-hover:text-accent">{cta}</span>
                      </span>
                      <LuArrowUpRight
                        className="relative h-5 w-5 shrink-0 text-fg-3 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                        aria-hidden
                      />
                    </GlowCard>
                  </a>
                </RevealItem>
              ))}
            </RevealGroup>

            <Reveal delay={0.15}>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {profiles.map(({ label, value, href, Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="group block rounded-3xl last:col-span-2 sm:last:col-span-1">
                    <GlowCard className="h-full p-5 transition-transform duration-500 group-hover:-translate-y-1">
                      <Icon className="relative h-5 w-5 text-fg-2 transition-colors group-hover:text-accent" aria-hidden />
                      <p className="relative mt-4 font-ui text-sm font-medium text-fg">{label}</p>
                      <p className="relative truncate text-xs text-fg-3">{value}</p>
                    </GlowCard>
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="glass flex items-center gap-4 rounded-3xl p-5">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent">
                  <LuMapPin className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="font-ui text-sm font-medium text-fg">Based in {site.location}</p>
                  <p className="text-xs text-fg-3">Pakistan Standard Time (UTC+5)</p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
