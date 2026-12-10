import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { LuMail } from "react-icons/lu";
import { SiLeetcode } from "react-icons/si";
import { site } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export const socialLinks = [
  { label: "GitHub", href: site.github, Icon: FaGithub },
  { label: "LinkedIn", href: site.linkedin, Icon: FaLinkedinIn },
  { label: "LeetCode", href: site.leetcode, Icon: SiLeetcode },
  { label: "Email", href: `mailto:${site.email}`, Icon: LuMail },
  { label: "WhatsApp", href: site.whatsapp, Icon: FaWhatsapp },
];

/** Social icon row with glow hover and animated tooltips. */
export function Socials({ className, size = "md" }: { className?: string; size?: "sm" | "md" }) {
  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {socialLinks.map(({ label, href, Icon }) => (
        <li key={label} className="group/social relative">
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            aria-label={label}
            className={cn(
              "relative grid place-items-center overflow-hidden rounded-full border border-line-strong bg-ink-900/60 text-fg-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-accent/70 hover:text-ink-950 hover:shadow-[0_0_28px_-4px_rgba(0,207,255,0.85)] focus-visible:-translate-y-1",
              size === "md" ? "h-12 w-12" : "h-9 w-9",
            )}
          >
            <span
              aria-hidden
              className="absolute inset-0 translate-y-full rounded-full bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/social:translate-y-0"
            />
            <Icon className={cn("relative", size === "md" ? "h-[18px] w-[18px]" : "h-4 w-4")} aria-hidden />
          </a>
          <span
            role="tooltip"
            className="pointer-events-none absolute -top-10 left-1/2 z-10 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-lg border border-line-strong bg-ink-800 px-2.5 py-1 font-ui text-xs text-fg opacity-0 shadow-[0_8px_20px_-8px_rgba(0,0,0,0.8)] transition-all duration-300 group-hover/social:translate-y-0 group-hover/social:opacity-100 group-focus-within/social:translate-y-0 group-focus-within/social:opacity-100"
          >
            {label}
          </span>
        </li>
      ))}
    </ul>
  );
}
