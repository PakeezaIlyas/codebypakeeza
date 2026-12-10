"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useState } from "react";
import { GlowCard } from "@/components/motion/TiltCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcon";
import { skillGroups, type SkillGroup } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export function Skills() {
  const [filter, setFilter] = useState<string>("all");
  const groups = filter === "all" ? skillGroups : skillGroups.filter((g) => g.id === filter);

  return (
    <section id="skills" className="section-y relative scroll-mt-24">
      <div aria-hidden className="absolute inset-x-0 top-1/3 -z-10 h-[50%] bg-[radial-gradient(ellipse_at_center,rgba(0,207,255,0.07),transparent_65%)]" />
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title="A toolkit backed by *shipped* *work.*"
          intro="Every skill below links to the project or certificate that proves it. Hover a tile to see where it was used."
        />

        <LayoutGroup>
          <div role="group" aria-label="Filter skills by category" className="mb-10 flex flex-wrap gap-2">
            {[{ id: "all", title: "All" }, ...skillGroups].map((g) => {
              const active = filter === g.id;
              return (
                <button
                  key={g.id}

                  aria-pressed={active}
                  onClick={() => setFilter(g.id)}
                  className={cn(
                    "relative rounded-full px-4 py-2 font-ui text-sm transition-colors duration-300",
                    active ? "text-ink-950" : "text-fg-2 hover:text-fg",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-tab"
                      className="absolute inset-0 rounded-full bg-accent shadow-[0_0_24px_-4px_rgba(0,207,255,0.8)]"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  {!active && <span className="absolute inset-0 rounded-full border border-line-strong" aria-hidden />}
                  <span className="relative font-medium">{g.title}</span>
                </button>
              );
            })}
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {groups.map((g, i) => (
                <motion.div
                  key={g.id}
                  layout
                  initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                  exit={{ opacity: 0, scale: 0.95, filter: "blur(6px)" }}
                  transition={{ duration: 0.7, ease, delay: filter === "all" ? (i % 3) * 0.08 : 0 }}
                  className={cn(filter !== "all" && "md:col-span-2 xl:col-span-3")}
                >
                  <GroupCard group={g} expanded={filter !== "all"} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </LayoutGroup>
      </div>
    </section>
  );
}

function GroupCard({ group, expanded }: { group: SkillGroup; expanded: boolean }) {
  return (
    <GlowCard className="group/card flex h-full flex-col p-7">
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-semibold tracking-tight text-fg">{group.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-fg-3">{group.blurb}</p>
        </div>
        <span className="font-mono text-xs text-fg-3">{String(group.skills.length).padStart(2, "0")}</span>
      </div>

      <ul className={cn("relative mt-6 grid gap-2.5", expanded ? "sm:grid-cols-2 lg:grid-cols-4" : "grid-cols-1")}>
        {group.skills.map((s) => (
          <li
            key={s.name}
            tabIndex={0}
            className="group/skill relative overflow-hidden rounded-xl border border-line bg-ink-950/40 px-3.5 py-3 outline-none transition-all duration-500 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-accent/[0.06] hover:shadow-[0_8px_30px_-12px_rgba(0,207,255,0.6)] focus-visible:border-accent/60"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent/[0.07] text-fg-2 transition-all duration-500 group-hover/skill:scale-110 group-hover/skill:text-accent group-hover/skill:drop-shadow-[0_0_8px_rgba(0,207,255,0.9)]">
                <TechIcon name={s.icon} className="h-[18px] w-[18px]" />
              </span>
              <div className="min-w-0">
                <p className="truncate font-ui text-[0.95rem] font-medium text-fg">{s.name}</p>
                <p className="truncate text-xs text-fg-3 transition-colors duration-300 group-hover/skill:text-hover group-focus-visible/skill:text-hover">
                  {s.proof}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {/* progress line drawn on reveal */}
      <div className="relative mt-auto pt-7">
        <div className="h-px w-full bg-line" />
        <motion.div
          className="absolute left-0 top-7 h-px w-full origin-left bg-gradient-to-r from-accent via-glow to-transparent shadow-[0_0_10px_#00cfff]"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease, delay: 0.3 }}
        />
      </div>
    </GlowCard>
  );
}
