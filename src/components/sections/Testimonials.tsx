"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { LuChevronLeft, LuChevronRight, LuQuote } from "react-icons/lu";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/portfolio";

/**
 * Auto-sliding glass carousel. Renders nothing until real testimonials are
 * added to src/data/portfolio.ts, so nothing is ever fabricated.
 */
export function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;

  useEffect(() => {
    if (n < 2 || paused) return;
    const id = setInterval(() => setI((v) => (v + 1) % n), 6000);
    return () => clearInterval(id);
  }, [n, paused]);

  if (n === 0) return null;
  const t = testimonials[i];

  return (
    <section id="testimonials" className="section-y relative scroll-mt-24">
      <div className="container-x">
        <SectionHeading index="07" eyebrow="Testimonials" title="Kind words from *people* I've *worked* *with.*" align="center" />
        <div
          className="glass relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] p-10 text-center md:p-14"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          aria-roledescription="carousel"
        >
          <LuQuote className="mx-auto h-10 w-10 text-accent" aria-hidden />
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              aria-live="polite"
            >
              <blockquote className="mt-6 font-display text-2xl leading-snug tracking-tight text-fg md:text-3xl">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-8">
                <p className="font-ui font-medium text-fg">{t.name}</p>
                <p className="text-sm text-fg-3">{t.role}</p>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
          {n > 1 && (
            <div className="mt-10 flex items-center justify-center gap-4">
              <button aria-label="Previous testimonial" onClick={() => setI((i - 1 + n) % n)} className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-fg-2 hover:text-accent">
                <LuChevronLeft className="h-5 w-5" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, k) => (
                  <button
                    key={k}
                    aria-label={`Show testimonial ${k + 1}`}
                    aria-current={k === i}
                    onClick={() => setI(k)}
                    className={`h-2 rounded-full transition-all duration-500 ${k === i ? "w-8 bg-accent" : "w-2 bg-fg-3/40"}`}
                  />
                ))}
              </div>
              <button aria-label="Next testimonial" onClick={() => setI((i + 1) % n)} className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-fg-2 hover:text-accent">
                <LuChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
