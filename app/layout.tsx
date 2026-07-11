import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "@/styles/globals.css";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { Footer } from "@/components/site/Footer";
import { Nav } from "@/components/site/Nav";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { ThemeVars } from "@/components/site/ThemeVars";
import { content } from "@/config/content.config";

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
  title: `${content.project.name} — ${content.hero.headlineLead} ${content.hero.headlineHighlight}`,
  description: content.hero.description,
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
      </body>
    </html>
  );
}
