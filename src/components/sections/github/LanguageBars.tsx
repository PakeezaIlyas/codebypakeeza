"use client";

import { motion } from "motion/react";

type Lang = { name: string; count: number; pct: number; color: string };

export function LanguageBars({ languages }: { languages: Lang[] }) {
  return (
    <div>
      {/* stacked bar */}
      <div className="flex h-3 w-full overflow-hidden rounded-full bg-ink-950" aria-hidden>
        {languages.map((l, i) => (
          <motion.span
            key={l.name}
            className="h-full"
            style={{ background: l.color }}
            initial={{ width: 0 }}
            whileInView={{ width: `${l.pct}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </div>
      <ul className="mt-6 space-y-4">
        {languages.map((l, i) => (
          <li key={l.name}>
            <div className="flex items-center justify-between font-ui text-sm">
              <span className="inline-flex items-center gap-2 text-fg">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: l.color, boxShadow: `0 0 8px ${l.color}` }} />
                {l.name}
              </span>
              <span className="text-fg-3">
                {l.count} repo{l.count === 1 ? "" : "s"} · {l.pct}%
              </span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink-950">
              <motion.div
                className="h-full rounded-full"
                style={{ background: `linear-gradient(90deg, ${l.color}, #7ae9ff)` }}
                initial={{ width: 0 }}
                whileInView={{ width: `${l.pct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, delay: 0.3 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
