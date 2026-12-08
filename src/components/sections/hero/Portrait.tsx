"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";
import { TechIcon } from "@/components/ui/TechIcon";
import { site } from "@/data/portfolio";

const orbit = [
  { icon: "nextjs", label: "Next.js", x: "-8%", y: "6%", depth: 26, delay: 0 },
  { icon: "react", label: "React", x: "88%", y: "2%", depth: 34, delay: 1.2 },
  { icon: "typescript", label: "TypeScript", x: "96%", y: "56%", depth: 20, delay: 0.6 },
  { icon: "kotlin", label: "Kotlin", x: "-12%", y: "62%", depth: 30, delay: 1.8 },
  { icon: "postgres", label: "PostgreSQL", x: "70%", y: "92%", depth: 24, delay: 2.4 },
  { icon: "flutter", label: "Flutter", x: "6%", y: "94%", depth: 18, delay: 3 },
  { icon: "tailwind", label: "Tailwind CSS", x: "44%", y: "-8%", depth: 14, delay: 0.9 },
];

/**
 * Animated profile frame with mouse parallax and orbiting tech icons.
 * Shows site.profileImage when set, otherwise an animated monogram.
 */
export function Portrait() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const rotX = useTransform(sy, [-1, 1], [8, -8]);
  const rotY = useTransform(sx, [-1, 1], [-10, 10]);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * 2);
      my.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my]);

  return (
    <div className="relative mx-auto aspect-square w-[min(78vw,440px)] [perspective:1200px]">
      {/* halo */}
      <div className="absolute inset-[-12%] animate-pulse-glow rounded-full bg-[radial-gradient(circle,rgba(0,207,255,0.28),transparent_62%)] blur-2xl" aria-hidden />

      <motion.div style={{ rotateX: rotX, rotateY: rotY }} className="relative h-full w-full [transform-style:preserve-3d]">
        {/* rotating rings */}
        <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-accent/25" aria-hidden />
        <div
          className="absolute inset-[7%] rounded-full border border-line-strong [animation:spin_24s_linear_infinite_reverse]"
          aria-hidden
        >
          <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-glow shadow-[0_0_14px_#42e8ff]" />
        </div>

        {/* frame */}
        <div className="absolute inset-[14%] rounded-full p-[2px] [background:conic-gradient(from_180deg,#00cfff,#081225_30%,#42e8ff_55%,#081225_80%,#00cfff)] shadow-[0_30px_80px_-20px_rgba(0,207,255,0.55)]">
          <div className="relative h-full w-full overflow-hidden rounded-full bg-ink-900">
            {site.profileImage ? (
              <Image
                src={site.profileImage}
                alt={`Portrait of ${site.name}`}
                fill
                priority
                sizes="(max-width: 768px) 60vw, 320px"
                className="object-cover"
              />
            ) : (
              <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_25%,#13224a,#081225_55%,#050816)]">
                <div className="grid-bg absolute inset-0 opacity-70" aria-hidden />
                <span className="relative font-display text-[clamp(4rem,14vw,7.5rem)] font-bold leading-none tracking-[-0.06em]">
                  <span className="text-fg">P</span>
                  <span className="text-gradient-animated">I</span>
                </span>
                <span className="absolute bottom-[18%] font-mono text-[0.7rem] uppercase tracking-[0.35em] text-fg-3">
                  full · stack
                </span>
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_60px_rgba(0,207,255,0.25)]" aria-hidden />
          </div>
        </div>

        {/* orbiting icons */}
        {orbit.map((o) => (
          <OrbitIcon key={o.label} {...o} sx={sx} sy={sy} />
        ))}
      </motion.div>
    </div>
  );
}

function OrbitIcon({
  icon,
  label,
  x,
  y,
  depth,
  delay,
  sx,
  sy,
}: (typeof orbit)[number] & { sx: ReturnType<typeof useSpring>; sy: ReturnType<typeof useSpring> }) {
  const tx = useTransform(sx, (v) => v * depth);
  const ty = useTransform(sy, (v) => v * depth);
  return (
    <motion.div
      className="absolute"
      style={{ left: x, top: y, x: tx, y: ty }}
      initial={{ opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.8 + delay * 0.15, type: "spring", stiffness: 200, damping: 16 }}
    >
      <div
        className="glass grid h-12 w-12 animate-float place-items-center rounded-2xl text-accent shadow-[0_10px_30px_-10px_rgba(0,207,255,0.6)] md:h-14 md:w-14"
        style={{ animationDelay: `${-delay}s` }}
        title={label}
      >
        <TechIcon name={icon} className="h-5 w-5 md:h-6 md:w-6" />
        <span className="sr-only">{label}</span>
      </div>
    </motion.div>
  );
}
