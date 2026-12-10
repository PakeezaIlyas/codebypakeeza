"use client";

import { useInView } from "motion/react";
import { useRef, useState } from "react";
import type { ContributionDay } from "@/lib/github";

const levelColor = ["#0f1c3a", "#0b4a66", "#00799c", "#00b3dd", "#42e8ff"];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function ContributionGraph({ weeks }: { weeks: ContributionDay[][] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const [hover, setHover] = useState<ContributionDay | null>(null);

  const cell = 12;
  const gap = 3;
  const width = weeks.length * (cell + gap);
  const height = 7 * (cell + gap) + 18;

  // Month labels at the first week that starts in a new month.
  const labels: { x: number; text: string }[] = [];
  weeks.forEach((w, i) => {
    const d = w[0];
    if (!d) return;
    const m = Number(d.date.slice(5, 7)) - 1;
    const prev = weeks[i - 1]?.[0];
    if (!prev || Number(prev.date.slice(5, 7)) - 1 !== m) labels.push({ x: i * (cell + gap), text: months[m] });
  });

  return (
    <div ref={ref} data-inview={inView || undefined} className="group/contrib">
      <div className="overflow-x-auto pb-2 [scrollbar-width:thin]">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          width={width}
          height={height}
          role="img"
          aria-label="GitHub contribution calendar for the last year"
          className="min-w-full"
        >
          {labels.map((l, i) =>
            i > 0 && l.x - labels[i - 1].x < 30 ? null : (
              <text key={l.x} x={l.x} y={10} fill="#73829f" fontSize="10" fontFamily="var(--font-satoshi)">
                {l.text}
              </text>
            ),
          )}
          <g transform="translate(0 18)">
            {weeks.map((w, wi) =>
              w.map((d) => {
                const dow = new Date(`${d.date}T00:00:00Z`).getUTCDay();
                return (
                  <rect
                    key={d.date}
                    x={wi * (cell + gap)}
                    y={dow * (cell + gap)}
                    width={cell}
                    height={cell}
                    rx={3}
                    fill={levelColor[d.level]}
                    stroke={d.level ? "#42e8ff" : "#00ffff"}
                    strokeOpacity={d.level ? 0.5 : 0.04}
                    className="contrib-cell"
                    style={{
                      animationDelay: `${wi * 12 + dow * 10}ms`,
                      filter: d.level >= 3 ? "drop-shadow(0 0 4px rgba(66,232,255,0.8))" : undefined,
                    }}
                    onPointerEnter={() => setHover(d)}
                    onPointerLeave={() => setHover(null)}
                  >
                    <title>{`${d.count} contribution${d.count === 1 ? "" : "s"} on ${d.date}`}</title>
                  </rect>
                );
              }),
            )}
          </g>
        </svg>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 font-ui text-xs text-fg-3">
        <p aria-live="polite" className="min-h-4">
          {hover
            ? `${hover.count} contribution${hover.count === 1 ? "" : "s"} on ${new Date(`${hover.date}T00:00:00Z`).toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}`
            : "Hover a day for details"}
        </p>
        <div className="flex items-center gap-1.5" aria-hidden>
          Less
          {levelColor.map((c) => (
            <span key={c} className="h-3 w-3 rounded-[3px]" style={{ background: c }} />
          ))}
          More
        </div>
      </div>
    </div>
  );
}
