import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { LuMail } from "react-icons/lu";
import { site } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export const socialLinks = [
  { label: "GitHub", href: site.github, Icon: FaGithub },
  { label: "LinkedIn", href: site.linkedin, Icon: FaLinkedinIn },
  { label: "Email", href: `mailto:${site.email}`, Icon: LuMail },
  { label: "WhatsApp", href: site.whatsapp, Icon: FaWhatsapp },
];

export function Socials({ className, size = "md" }: { className?: string; size?: "sm" | "md" }) {
  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {socialLinks.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            aria-label={label}
            className={cn(
              "group relative grid place-items-center rounded-full border border-line-strong bg-ink-900/50 text-fg-2 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-accent/60 hover:text-accent hover:shadow-[0_0_24px_-4px_rgba(0,207,255,0.7)]",
              size === "md" ? "h-11 w-11" : "h-9 w-9",
            )}
          >
            <Icon className={size === "md" ? "h-[18px] w-[18px]" : "h-4 w-4"} aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}
