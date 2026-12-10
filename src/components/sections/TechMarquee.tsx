import { TechIcon } from "@/components/ui/TechIcon";

const items = [
  ["nextjs", "Next.js"],
  ["react", "React"],
  ["typescript", "TypeScript"],
  ["tailwind", "Tailwind CSS"],
  ["postgres", "PostgreSQL"],
  ["drizzle", "Drizzle ORM"],
  ["stripe", "Stripe"],
  ["php", "PHP"],
  ["mysql", "MySQL"],
  ["kotlin", "Kotlin"],
  ["android", "Android"],
  ["flutter", "Flutter"],
  ["firebase", "Firebase"],
  ["vercel", "Vercel"],
  ["git", "Git"],
] as const;

/** Infinite, pause-on-hover technology ribbon. */
export function TechMarquee() {
  const row = [...items, ...items];
  return (
    <div className="relative border-y border-line bg-ink-900/40 py-6" aria-label="Technologies I work with">
      <div className="mask-fade-x group flex overflow-hidden">
        <ul className="flex shrink-0 animate-marquee items-center gap-12 pr-12 group-hover:[animation-play-state:paused]">
          {row.map(([icon, label], i) => (
            <li
              key={i}
              aria-hidden={i >= items.length}
              className="flex items-center gap-3 whitespace-nowrap font-display text-lg font-medium text-fg-3 transition-colors duration-300 hover:text-accent"
            >
              <TechIcon name={icon} className="h-5 w-5" />
              {label}
              <span className="ml-9 h-1.5 w-1.5 rotate-45 bg-accent/40" aria-hidden />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
