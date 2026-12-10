import { cacheLife } from "next/cache";
import { LuArrowUp, LuArrowUpRight } from "react-icons/lu";
import { nav, site } from "@/data/portfolio";
import { Logo } from "./Logo";
import { Socials } from "./Socials";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden border-t border-line">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-px w-[70%] -translate-x-1/2 bg-gradient-to-r from-transparent via-accent to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[100px]"
      />

      <div className="container-x relative py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-sm leading-relaxed text-fg-2">
              {site.role} building full-stack web platforms and mobile apps with care for detail,
              performance and people.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="group mt-6 inline-flex items-center gap-2 font-ui text-fg transition-colors hover:text-accent"
            >
              {site.email}
              <LuArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>
          </div>

          <nav aria-label="Footer">
            <p className="mb-5 font-ui text-xs uppercase tracking-[0.24em] text-fg-2">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {nav.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="text-fg-2 transition-colors hover:text-accent">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mb-5 font-ui text-xs uppercase tracking-[0.24em] text-fg-2">Connect</p>
            <Socials size="sm" />
            <p className="mt-6 text-sm text-fg-3">Based in {site.location}</p>
          </div>
        </div>

        <p
          aria-hidden
          className="mt-16 select-none bg-gradient-to-b from-white/[0.09] to-transparent bg-clip-text text-center font-display text-[clamp(3.5rem,15vw,12rem)] font-bold leading-none tracking-[-0.06em] text-transparent"
        >
          {site.shortName.toLowerCase()}
        </p>

        <div className="mt-8 flex flex-col items-center justify-between gap-6 border-t border-line pt-8 text-sm text-fg-3 sm:flex-row">
          <p>
            © <CopyrightYear /> {site.name}. Designed & built with Next.js.
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 font-ui text-fg-2 transition-all duration-300 hover:border-accent/60 hover:text-accent"
          >
            Back to top
            <LuArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
