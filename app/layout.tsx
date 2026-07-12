import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "@/styles/globals.css";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { Footer } from "@/components/site/Footer";
import { JsonLd } from "@/components/site/JsonLd";
import { Nav } from "@/components/site/Nav";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { ThemeVars } from "@/components/site/ThemeVars";
import { content } from "@/config/content.config";
import { env } from "@/lib/env";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    env.NEXT_PUBLIC_SITE_URL ?? "https://anara.example.com",
  ),
  title: `${content.project.name} — ${content.hero.headlineLead} ${content.hero.headlineHighlight}`,
  description: content.hero.description,
  applicationName: content.project.name,
  authors: [{ name: content.developer.name }],
  keywords: [
    content.project.name,
    content.developer.name,
    "cluster",
    "perumahan",
    "rumah tapak",
    content.project.locationLabel,
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: content.project.name,
    title: `${content.project.name} — ${content.hero.headlineLead} ${content.hero.headlineHighlight}`,
    description: content.hero.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${content.project.name} — ${content.hero.headlineLead} ${content.hero.headlineHighlight}`,
    description: content.hero.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: content.colors.primaryDark,
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="min-h-full bg-cream font-sans text-ink antialiased selection:bg-accent/30">
        <ThemeVars colors={content.colors} />
        <ScrollProgress />
        <div className="grain" aria-hidden="true" />
        <Nav />
        {children}
        <Footer />
        <FloatingWhatsApp />
        <JsonLd />
      </body>
    </html>
  );
}
