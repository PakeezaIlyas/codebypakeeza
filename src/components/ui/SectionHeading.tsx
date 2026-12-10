import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
  align = "left",
  className,
}: {
  index: string;
  eyebrow: string;
  /** Wrap accent words in *asterisks*. */
  title: string;
  intro?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <header className={cn("mb-14 max-w-3xl md:mb-20", align === "center" && "mx-auto text-center", className)}>
      <Reveal y={12} blur={false}>
        <p
          className={cn(
            "mb-5 inline-flex items-center gap-3 font-ui text-xs font-medium uppercase tracking-[0.28em] text-accent",
            align === "center" && "justify-center",
          )}
        >
          <span className="font-mono text-fg-3">{index}</span>
          <span className="h-px w-10 bg-gradient-to-r from-accent to-transparent" aria-hidden />
          {eyebrow}
        </p>
      </Reveal>
      <TextReveal
        text={title}
        className="font-display text-[clamp(2.3rem,5.4vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-fg"
      />
      {intro && (
        <Reveal delay={0.15} blur>
          <p className="mt-6 text-lg leading-relaxed text-fg-2 md:text-xl">{intro}</p>
        </Reveal>
      )}
    </header>
  );
}
