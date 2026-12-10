import type { Metadata, Viewport } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import { Ambient } from "@/components/effects/Ambient";
import { Cursor } from "@/components/effects/Cursor";
import { ScrollProgress } from "@/components/effects/ScrollProgress";
import { SmoothScroll } from "@/components/effects/SmoothScroll";
import { certifications, site } from "@/data/portfolio";
import "./globals.css";

/* Clash Display for headlines, Satoshi for text, Geist Mono for labels. */
const clash = localFont({
  src: "../fonts/ClashDisplay-Variable.woff2",
  variable: "--font-clash",
  weight: "200 700",
  display: "swap",
});
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const satoshi = localFont({
  src: "../fonts/Satoshi-Variable.woff2",
  variable: "--font-satoshi",
  weight: "300 900",
  display: "swap",
});

const title = `${site.name} | ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  keywords: site.keywords,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: site.url,
    title,
    description: site.description,
    siteName: site.name,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description: site.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#050816",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${site.email}`,
  telephone: site.phone,
  address: { "@type": "PostalAddress", addressLocality: "Sargodha", addressRegion: "Punjab", addressCountry: "PK" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Sargodha" },
  image: site.profileImage ? `${site.url}${site.profileImage}` : undefined,
  sameAs: [site.github, site.linkedin, site.leetcode],
  knowsAbout: ["Flutter", "Kotlin", "Android", "Jetpack Compose", "Firebase", "Next.js", "React", "TypeScript", "PostgreSQL", "PHP"],
  hasCredential: certifications
    .filter((c) => c.featured)
    .map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c.title,
      credentialCategory: "certificate",
      recognizedBy: { "@type": "Organization", name: c.issuer },
      url: c.verify,
    })),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${clash.variable} ${satoshi.variable} ${geistMono.variable}`}>
      <body>
        <a
          href="#main"
          className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-full bg-accent px-5 py-3 font-ui font-semibold text-ink-950 transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SmoothScroll>
          <Ambient />
          <ScrollProgress />
          {children}
          <Cursor />
        </SmoothScroll>
      </body>
    </html>
  );
}
