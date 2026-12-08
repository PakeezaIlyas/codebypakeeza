import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "outline";
type Size = "md" | "lg" | "sm";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-ui font-medium tracking-tight transition-[color,background,box-shadow,transform,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:pointer-events-none disabled:opacity-60 active:scale-[0.97]";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-ink-950 shadow-[0_0_0_1px_rgba(0,207,255,0.5),0_10px_40px_-10px_rgba(0,207,255,0.75)] hover:bg-hover hover:shadow-[0_0_0_1px_rgba(122,233,255,0.8),0_14px_60px_-8px_rgba(66,232,255,0.9)]",
  outline:
    "border border-line-strong bg-ink-900/40 text-fg backdrop-blur-md hover:border-accent/60 hover:text-hover hover:shadow-[0_0_30px_-8px_rgba(0,207,255,0.6)]",
  ghost: "text-fg-2 hover:text-fg hover:bg-white/[0.04]",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-[0.95rem]",
  lg: "h-14 px-8 text-base",
};

/** Sheen that sweeps across on hover. */
function Sheen() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 ease-out group-hover/btn:translate-x-full"
    />
  );
}

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external,
  ...rest
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  external?: boolean;
} & Omit<ComponentProps<"a">, "href">) {
  const cls = buttonClasses(variant, size, className);
  const content = (
    <>
      {variant === "primary" && <Sheen />}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );
  if (external || href.startsWith("http") || href.startsWith("mailto:") || href.endsWith(".pdf")) {
    return (
      <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" {...rest}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {content}
    </Link>
  );
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...rest
}: ComponentProps<"button"> & { variant?: Variant; size?: Size }) {
  return (
    <button className={buttonClasses(variant, size, className)} {...rest}>
      {variant === "primary" && <Sheen />}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
