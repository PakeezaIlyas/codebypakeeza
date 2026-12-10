"use client";

import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useDeferredValue, useMemo, useState } from "react";
import { FaGithub } from "react-icons/fa6";
import { LuArrowUpRight, LuChevronLeft, LuChevronRight, LuSearch, LuStar, LuX } from "react-icons/lu";
import { TiltCard } from "@/components/motion/TiltCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects, site, type Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { ProjectArt } from "./ProjectArt";

/** 9 fills the bento grid exactly (featured card spans 2×2). */
const PER_PAGE = 9;
const categories = ["All", "Full Stack", "Web", "Mobile"] as const;
const ease = [0.22, 1, 0.36, 1] as const;

export function Projects() {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const q = useDeferredValue(query.trim().toLowerCase());

  const filtered = useMemo(() => {
    const list = projects.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (!q) return true;
      return [p.title, p.summary, p.category, ...p.tech, ...p.features].join(" ").toLowerCase().includes(q);
    });
    return list.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  }, [category, q]);

  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, pages - 1);
  const visible = filtered.slice(current * PER_PAGE, current * PER_PAGE + PER_PAGE);

  return (
    <section id="projects" className="section-y relative scroll-mt-24">
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="Selected Work"
          title="Products I've *designed,* *built* and *shipped.*"
          intro="From a payments-enabled commerce platform to native Android apps, every project here is public on my GitHub."
        />

        {/* Controls */}
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <LayoutGroup id="project-filter">
            <div role="group" aria-label="Filter projects by category" className="glass inline-flex w-fit rounded-full p-1">
              {categories.map((c) => {
                const active = c === category;
                return (
                  <button
                    key={c}
                    aria-pressed={active}
                    onClick={() => {
                      setCategory(c);
                      setPage(0);
                    }}
                    className={cn(
                      "relative rounded-full px-4 py-2 font-ui text-sm font-medium transition-colors duration-300 md:px-5",
                      active ? "text-ink-950" : "text-fg-2 hover:text-fg",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="project-cat"
                        className="absolute inset-0 rounded-full bg-accent shadow-[0_0_20px_-4px_rgba(0,207,255,0.8)]"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    )}
                    <span className="relative">{c}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <label className="glass group relative flex h-12 w-full items-center gap-3 rounded-full px-5 transition-all duration-300 focus-within:border-accent/50 focus-within:shadow-[0_0_30px_-8px_rgba(0,207,255,0.6)] md:w-80">
            <LuSearch className="h-4 w-4 shrink-0 text-fg-3 transition-colors group-focus-within:text-accent" aria-hidden />
            <span className="sr-only">Search projects</span>
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(0);
              }}
              placeholder="Search by name or tech…"
              className="w-full bg-transparent font-ui text-sm text-fg outline-none placeholder:text-fg-3 [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="text-fg-3 hover:text-fg">
                <LuX className="h-4 w-4" />
              </button>
            )}
          </label>
        </div>

        <p className="sr-only" aria-live="polite">
          {filtered.length} project{filtered.length === 1 ? "" : "s"} shown
        </p>

        <motion.ul layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.94, filter: "blur(8px)" }}
                transition={{ duration: 0.7, ease, delay: (i % 3) * 0.06 }}
                className={cn(p.featured && current === 0 && category === "All" && !q && i === 0 && "md:col-span-2 lg:row-span-2")}
              >
                <ProjectCard project={p} wide={!!(p.featured && current === 0 && category === "All" && !q && i === 0)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {filtered.length === 0 && (
          <div className="card grid place-items-center px-6 py-20 text-center">
            <p className="font-display text-2xl text-fg">No projects match “{query}”.</p>
            <button
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
              className="mt-4 font-ui text-accent hover:text-hover"
            >
              Reset filters
            </button>
          </div>
        )}

        {pages > 1 && (
          <nav aria-label="Project pages" className="mt-12 flex items-center justify-center gap-3">
            <PageBtn label="Previous page" disabled={current === 0} onClick={() => setPage(current - 1)}>
              <LuChevronLeft className="h-5 w-5" />
            </PageBtn>
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                aria-label={`Page ${i + 1}`}
                aria-current={i === current ? "page" : undefined}
                className={cn(
                  "h-11 min-w-11 rounded-full border font-ui text-sm transition-all duration-300",
                  i === current
                    ? "border-accent bg-accent/15 text-accent shadow-[0_0_20px_-6px_rgba(0,207,255,0.8)]"
                    : "border-line-strong text-fg-2 hover:border-accent/50 hover:text-fg",
                )}
              >
                {i + 1}
              </button>
            ))}
            <PageBtn label="Next page" disabled={current >= pages - 1} onClick={() => setPage(current + 1)}>
              <LuChevronRight className="h-5 w-5" />
            </PageBtn>
          </nav>
        )}

        <div className="mt-14 text-center">
          <a
            href={`${site.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-ui text-fg-2 transition-colors hover:text-accent"
          >
            <FaGithub className="h-5 w-5" aria-hidden />
            Browse all repositories on GitHub
            <LuArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}

function PageBtn({
  children,
  label,
  disabled,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-full border border-line-strong text-fg-2 transition-all duration-300 hover:border-accent/50 hover:text-accent disabled:pointer-events-none disabled:opacity-30"
    >
      {children}
    </button>
  );
}

function ProjectCard({ project: p, wide }: { project: Project; wide: boolean }) {
  const repoUrl = `${site.github}/${p.repo}`;
  return (
    <TiltCard as="article" max={wide ? 3 : 6} className="group flex h-full flex-col overflow-hidden">
      {/* Preview */}
      <div className={cn("relative overflow-hidden border-b border-line", wide ? "aspect-[16/8] lg:aspect-auto lg:min-h-[360px] lg:flex-1" : "aspect-[16/10]")}>
        <div className="h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]">
          {p.image ? (
            <Image
              src={p.image}
              alt={`Screenshot of ${p.title}`}
              fill
              sizes={wide ? "(max-width: 768px) 100vw, 800px" : "(max-width: 768px) 100vw, 400px"}
              className="object-cover object-top"
            />
          ) : (
            <ProjectArt art={p.art} title={p.title} />
          )}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-transparent opacity-80" />
        <div className="absolute left-4 top-4 flex gap-2">
          <span className="glass rounded-full px-3 py-1 font-ui text-xs text-fg">{p.category}</span>
          {p.featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 font-ui text-xs font-semibold text-ink-950">
              <LuStar className="h-3 w-3" aria-hidden /> Featured
            </span>
          )}
          {p.live && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-success/40 bg-ink-950/80 px-3 py-1 font-ui text-xs text-success">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" aria-hidden /> Live
            </span>
          )}
        </div>
        <span className="absolute bottom-4 right-4 font-mono text-xs text-fg-3">{p.year}</span>
      </div>

      {/* Body */}
      <div className={cn("relative flex flex-1 flex-col p-6 md:p-7", wide && "lg:flex-none lg:p-9")}>
        <h3 className="font-display text-2xl font-semibold tracking-tight text-fg transition-colors duration-300 group-hover:text-hover">
          {p.title}
        </h3>
        <p className="mt-3 leading-relaxed text-fg-2">{p.summary}</p>

        {wide && (
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {p.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-fg-2">
                <span className="h-1 w-1 rounded-full bg-accent" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
        )}

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {p.tech.map((t) => (
            <li
              key={t}
              className="rounded-md border border-line bg-accent/[0.04] px-2.5 py-1 font-mono text-[0.72rem] text-accent-2 transition-colors duration-300 group-hover:border-accent/25"
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center gap-3 pt-7">
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong px-4 font-ui text-sm text-fg transition-all duration-300 hover:border-accent/60 hover:text-accent hover:shadow-[0_0_20px_-6px_rgba(0,207,255,0.7)]"
          >
            <FaGithub className="h-4 w-4" aria-hidden />
            Code
            <span className="sr-only">for {p.title} on GitHub</span>
          </a>
          {p.live ? (
            <a
              href={p.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-accent px-4 font-ui text-sm font-semibold text-ink-950 transition-all duration-300 hover:bg-hover hover:shadow-[0_0_24px_-4px_rgba(0,207,255,0.9)]"
            >
              Live Demo
              <LuArrowUpRight className="h-4 w-4" aria-hidden />
              <span className="sr-only">of {p.title}</span>
            </a>
          ) : (
            <span className="font-ui text-xs text-fg-3">Source on GitHub</span>
          )}
        </div>
      </div>
    </TiltCard>
  );
}
