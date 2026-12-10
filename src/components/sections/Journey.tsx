"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { FaMeta } from "react-icons/fa6";
import { LuArrowUpRight, LuBriefcase, LuCode, LuMapPin, LuRocket } from "react-icons/lu";
import { GlowCard } from "@/components/motion/TiltCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { journey, type JourneyItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const kindMeta = {
  work: { label: "Experience", Icon: LuBriefcase },
  build: { label: "Build", Icon: LuCode },
  launch: { label: "Launch", Icon: LuRocket },
  learning: { label: "Certification", Icon: FaMeta },
} as const;

export function Journey() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-journey-line]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: "[data-journey-list]", start: "top 70%", end: "bottom 70%", scrub: 0.6 },
        },
      );

      if (reduce) return;
      gsap.utils.toArray<HTMLElement>("[data-journey-item]").forEach((item) => {
        const side = item.dataset.side === "left" ? -60 : 60;
        gsap.from(item.querySelector("[data-journey-card]"), {
          x: window.innerWidth >= 1024 ? side : 30,
          opacity: 0,
          filter: "blur(10px)",
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: { trigger: item, start: "top 82%" },
        });
        gsap.from(item.querySelector("[data-journey-dot]"), {
          scale: 0,
          duration: 0.8,
          ease: "back.out(3)",
          scrollTrigger: { trigger: item, start: "top 75%" },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="journey" ref={root} className="section-y relative scroll-mt-24">
      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Experience"
          title="Five internships, live launches and *real* *products.*"
          intro="My professional experience alongside the builds and credentials that shaped it."
        />

        <ol data-journey-list className="relative">
          {/* rail */}
          <div aria-hidden className="absolute bottom-0 left-[19px] top-0 w-px bg-line lg:left-1/2 lg:-translate-x-1/2" />
          <div
            aria-hidden
            data-journey-line
            className="absolute bottom-0 left-[19px] top-0 w-px origin-top bg-gradient-to-b from-accent via-glow to-accent/0 shadow-[0_0_12px_#00cfff] lg:left-1/2 lg:-translate-x-1/2"
          />

          {journey.map((item, i) => (
            <TimelineItem key={item.title} item={item} side={i % 2 === 0 ? "left" : "right"} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function monogram(org: string) {
  const words = org.replace(/[^A-Za-z ]/g, " ").split(/\s+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function TimelineItem({ item, side }: { item: JourneyItem; side: "left" | "right" }) {
  const { Icon, label } = kindMeta[item.kind];
  return (
    <li data-journey-item data-side={side} className="relative grid pb-12 pl-14 last:pb-0 lg:grid-cols-2 lg:gap-16 lg:pl-0">
      {/* node */}
      <div
        data-journey-dot
        className="absolute left-0 top-6 z-10 grid h-10 w-10 place-items-center rounded-xl border border-line-strong bg-ink-900 text-accent shadow-[0_0_24px_-4px_rgba(0,207,255,0.7)] lg:left-1/2 lg:-translate-x-1/2"
      >
        <Icon className="h-[18px] w-[18px]" aria-hidden />
      </div>

      {/* date on the opposite side (desktop) */}
      <div
        className={cn(
          "hidden pt-7 lg:block",
          side === "left" ? "order-2 pl-4 text-left" : "order-1 pr-4 text-right",
        )}
      >
        <p className="font-display text-2xl font-semibold tracking-tight text-fg-3">{item.date}</p>
      </div>

      <div data-journey-card className={cn(side === "left" ? "order-1 lg:pr-4" : "order-2 lg:pl-4")}>
        <GlowCard className="p-7 md:p-8">
          <div className="relative flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-accent/30 bg-accent/[0.08] px-3 py-1 font-ui text-xs font-medium text-accent">
              {label}
            </span>
            <span className="font-ui text-sm text-fg-3 lg:hidden">{item.date}</span>
          </div>
          <div className="relative mt-5 flex items-start gap-4">
            <span
              aria-hidden
              className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line-strong bg-gradient-to-br from-accent/20 to-ink-950 font-display text-sm font-bold tracking-tight text-accent shadow-[inset_0_0_16px_-6px_rgba(0,207,255,0.7)]"
            >
              {item.kind === "work" ? monogram(item.org) : <Icon className="h-5 w-5" />}
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight text-fg">{item.title}</h3>
              <p className="mt-1 font-ui text-sm text-accent-2">
                {item.org}
                {item.location && (
                  <span className="ml-2 inline-flex items-center gap-1 text-fg-3">
                    <LuMapPin className="h-3.5 w-3.5" aria-hidden />
                    {item.location}
                  </span>
                )}
              </p>
            </div>
          </div>
          <p className="relative mt-4 leading-relaxed text-fg-2">{item.summary}</p>
          <ul className="relative mt-4 space-y-2">
            {item.points.map((p) => (
              <li key={p} className="flex gap-3 text-[0.95rem] leading-relaxed text-fg-2">
                <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
          <div className="relative mt-6 flex flex-wrap items-center justify-between gap-4">
            <ul className="flex flex-wrap gap-1.5">
              {item.tech.map((t) => (
                <li key={t} className="rounded-md border border-line bg-ink-950/50 px-2 py-1 font-mono text-[0.7rem] text-fg-2">
                  {t}
                </li>
              ))}
            </ul>
            {item.link && (
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 font-ui text-sm text-fg-2 transition-colors hover:text-accent"
              >
                View
                <LuArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                <span className="sr-only">{item.title}</span>
              </a>
            )}
          </div>
        </GlowCard>
      </div>
    </li>
  );
}
