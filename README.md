# codebypakeeza: Pakeeza Ilyas · Portfolio

Personal portfolio of **Pakeeza Ilyas, Full Stack Developer**. Built with Next.js 16 (App Router, Cache Components), React 19, TypeScript and Tailwind CSS v4.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Copy `.env.example` to `.env.local` and fill in what you need (everything is optional).

## Editing content

**All text lives in [`src/data/portfolio.ts`](src/data/portfolio.ts).** Every fact there comes from GitHub, Coursera certificates or details Pakeeza supplied. Nothing is invented.

| To add… | Do this |
| --- | --- |
| Resume | Put the PDF at `public/resume.pdf` (the hero "Download Resume" button links there). |
| Profile photo | Put it at `public/profile.webp` and set `profileImage: "/profile.webp"` in `site`. Until then the hero shows an animated monogram. |
| Work experience from LinkedIn | Add entries to `journey` (use `kind: "build"`). |
| Spoken languages / interests | Fill the `languages` / `interests` arrays. Their cards appear automatically. |
| Testimonials | Add **real** recommendations to `testimonials`. The section stays hidden while the list is empty. |
| A new project | Add to `projects`. Give it `image` (a screenshot in `public/projects`) or pick an `art` style for the generated mock-up. |
| A certificate | Add to `certifications` with its Coursera verify URL. |

## How it works

- **Animation**: Motion (Framer Motion) for reveals, text reveal, magnetic buttons, tilt cards, layout transitions; GSAP ScrollTrigger for the scrubbed timeline; Lenis for smooth scrolling (synced to GSAP's ticker); Three.js for the hero particle wave. Everything respects `prefers-reduced-motion`.
- **Performance**: the Three.js scene is code-split and loads only on desktop-class devices after the page is idle. Glass surfaces avoid `backdrop-filter` except on floating overlays. The contribution calendar animates with one CSS animation. Fonts are self-hosted through `next/font`.
- **GitHub section**: `src/lib/github.ts` fetches the profile, repositories and contribution calendar on the server inside a `"use cache"` function (`cacheLife("hours")`). If GitHub is unreachable or rate-limited, it falls back to a verified snapshot. Set `GITHUB_TOKEN` to avoid rate limits.
- **Contact form**: React Hook Form + Zod validation. It sends through EmailJS if the `NEXT_PUBLIC_EMAILJS_*` vars are set, otherwise through `/api/contact` (Resend, with honeypot and rate limiting) if `RESEND_API_KEY` is set, otherwise it opens a pre-filled `mailto:`.
- **SEO**: metadata, Open Graph image (`app/opengraph-image.tsx`), JSON-LD `Person` schema, `sitemap.xml`, `robots.txt`, web manifest.

## Structure

```
src/
  app/            layout (fonts, metadata, JSON-LD), page, api/contact, SEO routes
  components/
    effects/      smooth scroll, cursor, scroll progress, ambient background
    layout/       navbar, footer, socials, floating WhatsApp
    motion/       Reveal, TextReveal, Magnetic, TiltCard/GlowCard, CountUp
    sections/     hero, about, skills, journey, projects, github, certifications, testimonials, contact
    ui/           Button, SectionHeading, TechIcon
  data/           portfolio.ts (content), contributions snapshot
  lib/            github.ts, contact-schema.ts, utils.ts
  fonts/          Satoshi (ITF Free Font License)
```
