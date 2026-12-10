"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect } from "react";
import { LuAward, LuBadgeCheck, LuBriefcase } from "react-icons/lu";
import { TechIcon } from "@/components/ui/TechIcon";
import { site } from "@/data/portfolio";

const orbit = [
  { icon: "nextjs", label: "Next.js", x: "2%", y: "10%", depth: 26, delay: 0 },
  { icon: "react", label: "React", x: "86%", y: "4%", depth: 34, delay: 1.2 },
  { icon: "typescript", label: "TypeScript", x: "93%", y: "60%", depth: 20, delay: 0.6 },
  { icon: "flutter", label: "Flutter", x: "-4%", y: "64%", depth: 30, delay: 1.8 },
];

const chips = [
  { Icon: LuBriefcase, value: "5", label: "Internships", x: "-14%", y: "34%", depth: 40, delay: 0.4 },
  { Icon: LuAward, value: "15", label: "Certificates", x: "72%", y: "82%", depth: 48, delay: 1.4 },
  { Icon: LuBadgeCheck, value: "Meta", label: "Certified developer", x: "-6%", y: "86%", depth: 36, delay: 2.2 },
];

/**
 * Large floating profile frame: conic glow ring, rotating orbits, mouse
 * parallax on every layer, glass stat chips. Uses site.profileImage when set.
 */
export function Portrait() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 16 });
  const sy = useSpring(my, { stiffness: 50, damping: 16 });
  const rotX = useTransform(sy, [-1, 1], [7, -7]);
  const rotY = useTransform(sx, [-1, 1], [-9, 9]);
  const photoX = useTransform(sx, (v) => v * -6);
  const photoY = useTransform(sy, (v) => v * -6);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * 2);
      my.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my]);

  return (
    <div className="relative mx-auto aspect-square w-[min(78vw,340px)] sm:w-[min(70vw,440px)] lg:w-[min(80vw,520px)] [perspective:1400px]">
      {/* light */}
      <div className="absolute inset-[-14%] animate-pulse-glow rounded-full bg-[radial-gradient(circle,rgba(0,207,255,0.30),rgba(0,207,255,0.06)_45%,transparent_65%)]" aria-hidden />

      <div className="h-full w-full animate-float [animation-duration:8s]">
        <motion.div style={{ rotateX: rotX, rotateY: rotY }} className="relative h-full w-full [transform-style:preserve-3d]">
          {/* orbits */}
          <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-accent/25" aria-hidden />
          <div className="absolute inset-[6%] rounded-full border border-line-strong [animation:spin_26s_linear_infinite_reverse]" aria-hidden>
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-glow shadow-[0_0_14px_#42e8ff]" />
            <span className="absolute -bottom-1 left-1/3 h-1.5 w-1.5 rounded-full bg-accent-2 shadow-[0_0_10px_#39d5ff]" />
          </div>

          {/* frame */}
          <div className="absolute inset-[13%] rounded-full p-[3px] [background:conic-gradient(from_200deg,#00cfff,#0d1833_28%,#7ae9ff_52%,#0d1833_78%,#00cfff)] shadow-[0_40px_100px_-30px_rgba(0,207,255,0.65),0_0_0_10px_rgba(8,18,37,0.65)]">
            <div className="relative h-full w-full overflow-hidden rounded-full bg-ink-900">
              {site.profileImage ? (
                <motion.div style={{ x: photoX, y: photoY }} className="absolute inset-[-2.5%]">
                  <Image
                    src={site.profileImage}
                    alt={`Portrait of ${site.name}`}
                    fill
                    priority
                    quality={90}
                    sizes="(max-width: 768px) 70vw, 400px"
                    className="object-cover"
                  />
                </motion.div>
              ) : (
                <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_25%,#13224a,#081225_55%,#050816)]">
                  <div className="grid-bg absolute inset-0 opacity-70" aria-hidden />
                  <span className="relative font-display text-[clamp(4.5rem,15vw,8.5rem)] font-semibold leading-none tracking-[-0.04em]">
                    <span className="text-fg">P</span>
                    <span className="text-gradient">I</span>
                  </span>
                </div>
              )}
              {/* rim light + vignette */}
              <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_70%_15%,rgba(122,233,255,0.18),transparent_45%)]" aria-hidden />
              <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_70px_rgba(5,8,22,0.55),inset_0_0_24px_rgba(0,207,255,0.25)]" aria-hidden />
            </div>
          </div>

          {orbit.map((o) => (
            <Floating key={o.label} x={o.x} y={o.y} depth={o.depth} delay={o.delay} sx={sx} sy={sy}>
              <div
                className="glass grid h-12 w-12 animate-float place-items-center rounded-2xl text-accent shadow-[0_10px_30px_-10px_rgba(0,207,255,0.6)] md:h-14 md:w-14"
                style={{ animationDelay: `${-o.delay}s` }}
                title={o.label}
              >
                <TechIcon name={o.icon} className="h-5 w-5 md:h-6 md:w-6" />
                <span className="sr-only">{o.label}</span>
              </div>
            </Floating>
          ))}

          {chips.map(({ Icon, value, label, x, y, depth, delay }) => (
            <Floating key={label} x={x} y={y} depth={depth} delay={delay} sx={sx} sy={sy} className="hidden sm:block">
              <div
                className="glass-blur flex animate-float items-center gap-3 rounded-2xl py-2.5 pl-2.5 pr-4 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.8),0_0_30px_-12px_rgba(0,207,255,0.6)]"
                style={{ animationDelay: `${-delay * 1.7}s`, animationDuration: "9s" }}
              >
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent/15 text-accent">
                  <Icon className="h-[18px] w-[18px]" aria-hidden />
                </span>
                <span className="leading-tight">
                  <span className="block font-display text-lg font-semibold text-fg">{value}</span>
                  <span className="block whitespace-nowrap font-ui text-[0.7rem] text-fg-2">{label}</span>
                </span>
              </div>
            </Floating>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function Floating({
  children,
  x,
  y,
  depth,
  delay,
  sx,
  sy,
  className,
}: {
  children: React.ReactNode;
  x: string;
  y: string;
  depth: number;
  delay: number;
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  className?: string;
}) {
  const tx = useTransform(sx, (v) => v * depth);
  const ty = useTransform(sy, (v) => v * depth);
  return (
    <motion.div
      className={`absolute ${className ?? ""}`}
      style={{ left: x, top: y, x: tx, y: ty }}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.7 + delay * 0.15, type: "spring", stiffness: 180, damping: 16 }}
    >
      {children}
    </motion.div>
  );
}
