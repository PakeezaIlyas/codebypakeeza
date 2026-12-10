"use client";

import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { LuArrowDown, LuArrowDownRight, LuDownload, LuSend } from "react-icons/lu";
import { scrollToId, useLenis } from "@/components/effects/SmoothScroll";
import { Magnetic } from "@/components/motion/Magnetic";
import { Socials } from "@/components/layout/Socials";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/data/portfolio";
import { Portrait } from "./Portrait";
import { Typewriter } from "./Typewriter";

gsap.registerPlugin(ScrollTrigger);

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

const ease = [0.22, 1, 0.36, 1] as const;

/** Deterministic particle field (same on server and client). */
const particles = (() => {
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  return Array.from({ length: 26 }, () => ({
    left: +(rnd() * 100).toFixed(3),
    top: +(rnd() * 100).toFixed(3),
    size: +(1 + rnd() * 2.5).toFixed(2),
    duration: +(7 + rnd() * 9).toFixed(2),
    delay: +(-rnd() * 12).toFixed(2),
    opacity: +(0.25 + rnd() * 0.55).toFixed(2),
  }));
})();

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const lenis = useLenis();
  const [scene, setScene] = useState(false);

  // WebGL wave only on capable desktop devices, after the page is idle.
  useEffect(() => {
    if (reduce) return;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    const capable =
      window.matchMedia("(min-width: 768px)").matches &&
      (navigator.hardwareConcurrency ?? 8) > 4 &&
      !nav.connection?.saveData;
    if (!capable) return;
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    const start = () => setScene(true);
    if (w.requestIdleCallback) w.requestIdleCallback(start);
    else setTimeout(start, 600);
  }, [reduce]);

  // GSAP: cursor-following glow + scroll-scrubbed parallax/fade on exit.
  useEffect(() => {
    const section = ref.current;
    if (!section || reduce) return;
    let onMove: ((e: PointerEvent) => void) | null = null;
    const ctx = gsap.context(() => {
      if (window.matchMedia("(pointer: fine)").matches && glowRef.current) {
        const xTo = gsap.quickTo(glowRef.current, "x", { duration: 0.8, ease: "power3.out" });
        const yTo = gsap.quickTo(glowRef.current, "y", { duration: 0.8, ease: "power3.out" });
        onMove = (e: PointerEvent) => {
          const r = section.getBoundingClientRect();
          xTo(e.clientX - r.left);
          yTo(e.clientY - r.top);
        };
        section.addEventListener("pointermove", onMove);
        gsap.to(glowRef.current, { opacity: 1, duration: 1.2, delay: 0.6 });
      }
      const scrub = { trigger: section, start: "top top", end: "bottom top", scrub: 0.5 };
      gsap.to(contentRef.current, { yPercent: 18, opacity: 0, ease: "none", scrollTrigger: scrub });
      gsap.to(artRef.current, { yPercent: 8, ease: "none", scrollTrigger: { ...scrub } });
    }, section);
    return () => {
      if (onMove) section.removeEventListener("pointermove", onMove);
      ctx.revert();
    };
  }, [reduce]);

  return (
    <section
      id="top"
      ref={ref}
      aria-label="Introduction"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-32 pt-24 md:pt-32"
    >
      {/* ---------------------------------------------------------- Backdrop */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[160vmax] w-[160vmax] -translate-x-1/2 -translate-y-1/2 animate-[spin_60s_linear_infinite] bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0deg,rgba(0,207,255,0.07)_60deg,transparent_120deg,rgba(57,213,255,0.05)_220deg,transparent_300deg)]" />
        <div className="absolute -left-[10%] top-[8%] h-[46vmax] w-[46vmax] animate-blob rounded-full bg-[radial-gradient(circle,rgba(0,207,255,0.16),transparent_62%)]" />
        <div
          className="absolute -right-[12%] top-[30%] h-[42vmax] w-[42vmax] animate-blob rounded-full bg-[radial-gradient(circle,rgba(66,232,255,0.12),transparent_62%)]"
          style={{ animationDelay: "-9s" }}
        />
        <div className="absolute left-1/2 top-[-30%] h-[70vh] w-[90vw] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(122,233,255,0.14),transparent_62%)]" />
        <div className="grid-bg absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-[60%] opacity-80">{scene && <HeroScene />}</div>
        {particles.map((p, i) => (
          <span
            key={i}
            className="absolute animate-float rounded-full bg-hover shadow-[0_0_8px_#42e8ff]"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
              opacity: p.opacity,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
        <div
          ref={glowRef}
          className="absolute left-0 top-0 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,207,255,0.16),transparent_60%)] opacity-0"
        />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-ink-950 via-ink-950/70 to-transparent" />
      </div>

      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.12fr_1fr] lg:gap-12">
        {/* ------------------------------------------------------ Introduction */}
        <div ref={contentRef}>
          <motion.div variants={container} initial={reduce ? "show" : "hidden"} animate="show">
            <motion.p
              variants={fadeUp}
              className="glass mb-8 inline-flex items-center gap-3 rounded-full py-1.5 pl-1.5 pr-4 font-ui text-sm text-fg-2"
            >
              <span className="relative inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-success/10 px-3 py-1 text-xs font-medium text-success">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                </span>
                Meta Certified
              </span>
              <span className="hidden whitespace-nowrap sm:inline">Software Engineer · {site.location}</span>
              <span className="whitespace-nowrap sm:hidden">{site.location}</span>
            </motion.p>

            <h1 className="font-display tracking-[-0.02em]">
              <motion.span variants={fadeUp} className="block font-ui text-[clamp(1.15rem,2vw,1.5rem)] font-medium tracking-normal text-fg-2">
                Hi, I&apos;m
              </motion.span>
              <motion.span
                variants={fadeUp}
                className="mt-2 block whitespace-nowrap text-[clamp(2.9rem,6vw,5.6rem)] font-semibold leading-[0.95] text-fg"
              >
                Pakeeza <span className="text-gradient-animated">Ilyas</span>
              </motion.span>
              <motion.span
                variants={fadeUp}
                className="mt-4 block text-[clamp(1.6rem,3vw,2.5rem)] font-medium leading-tight text-fg/90"
              >
                Full Stack Developer
              </motion.span>
            </h1>

            <motion.p variants={fadeUp} className="mt-5 flex items-center gap-3 font-mono text-[clamp(0.95rem,1.4vw,1.1rem)] text-fg-2">
              <span className="text-accent" aria-hidden>
                &gt;_
              </span>
              <Typewriter words={site.roles} className="text-hover" />
            </motion.p>

            <motion.p variants={fadeUp} className="mt-6 max-w-xl text-lg leading-relaxed text-fg-2 md:text-xl">
              {site.tagline}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-3">
              <Magnetic>
                <ButtonLink href="#projects" size="lg" className="px-7">
                  View Projects
                  <LuArrowDownRight className="h-5 w-5 transition-transform duration-500 group-hover/btn:-rotate-45" aria-hidden />
                </ButtonLink>
              </Magnetic>
              <Magnetic>
                <ButtonLink href={site.resume} variant="outline" size="lg" className="px-7" download="Pakeeza-Ilyas-CV.pdf">
                  <LuDownload className="h-5 w-5" aria-hidden />
                  Download Resume
                </ButtonLink>
              </Magnetic>
              <Magnetic>
                <ButtonLink href="#contact" variant="ghost" size="lg" className="border border-line-strong px-7 hover:border-accent/60 hover:shadow-[0_0_28px_-6px_rgba(0,207,255,0.7)]">
                  Contact Me
                  <LuSend className="h-[18px] w-[18px]" aria-hidden />
                </ButtonLink>
              </Magnetic>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-10">
              <Socials />
            </motion.div>
          </motion.div>
        </div>

        {/* ---------------------------------------------------------- Portrait */}
        <motion.div
          ref={artRef}
          className="order-first lg:order-none"
          initial={reduce ? false : { opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, ease, delay: 0.25 }}
        >
          <Portrait />
        </motion.div>
      </div>

      {/* ------------------------------------------------------- Scroll down */}
      <motion.button
        type="button"
        onClick={() => scrollToId(lenis, "about")}
        aria-label="Scroll down to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8, ease }}
        className="group absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 md:bottom-8"
      >
        <span className="font-ui text-[0.68rem] uppercase tracking-[0.35em] text-fg-3 transition-colors duration-300 group-hover:text-accent">
          Scroll down
        </span>
        <span className="relative grid h-12 w-12 place-items-center rounded-full border border-line-strong bg-ink-900/70 text-accent shadow-[0_0_24px_-6px_rgba(0,207,255,0.6)] transition-all duration-500 group-hover:border-accent/70 group-hover:bg-accent group-hover:text-ink-950 group-hover:shadow-[0_0_40px_-4px_rgba(0,207,255,0.95)]">
          <span className="absolute inset-0 animate-ping rounded-full border border-accent/40 [animation-duration:2.6s]" aria-hidden />
          <LuArrowDown className="h-5 w-5 animate-bounce" aria-hidden />
        </span>
      </motion.button>
    </section>
  );
}
