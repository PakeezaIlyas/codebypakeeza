import { cn } from "@/lib/utils";

/** Animated monogram mark: rotating conic ring around "PI". */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-grid h-9 w-9 place-items-center", className)} aria-hidden>
      <span className="absolute inset-0 animate-spin-slow rounded-xl bg-[conic-gradient(from_0deg,#00cfff,transparent_35%,#42e8ff_55%,transparent_80%,#00cfff)] opacity-80" />
      <span className="absolute inset-[1.5px] rounded-[10px] bg-ink-950" />
      <span className="relative font-display text-[0.95rem] font-bold tracking-tight text-fg">
        P<span className="text-accent">I</span>
      </span>
    </span>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("group inline-flex items-center gap-3", className)}>
      <LogoMark className="transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-105" />
      <span className="font-display text-[1.05rem] font-semibold tracking-tight text-fg">
        <span className="text-fg-3">codeby</span>pakeeza<span className="text-accent">.</span>
      </span>
    </span>
  );
}
