import Link from "next/link";
import { CtaForm } from "@/components/sections/CtaForm";
import { Hero } from "@/components/sections/Hero";
import { LocationHighlights } from "@/components/sections/LocationHighlights";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { TrustMarquee } from "@/components/sections/TrustMarquee";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading, SectionShell } from "@/components/site/SectionShell";
import { Icon, type IconName } from "@/components/ui/icon";

const explore: { href: string; icon: string; title: string; desc: string }[] = [
  {
    href: "/tipe",
    icon: "home",
    title: "Tipe Unit",
    desc: "Pilih rumah yang pas untuk keluarga.",
  },
  {
    href: "/kpr",
    icon: "calculator",
    title: "Simulasi KPR",
    desc: "Cek estimasi cicilan bulananmu.",
  },
  {
    href: "/galeri",
    icon: "images",
    title: "Galeri & Denah",
    desc: "Lihat foto & denah tiap tipe.",
  },
  {
    href: "/tentang",
    icon: "building-2",
    title: "Tentang Developer",
    desc: "Track record & kepercayaan mitra.",
  },
  {
    href: "/kontak",
    icon: "message-circle",
    title: "Kontak & WA",
    desc: "Chat tim marketing langsung.",
  },
];

export default function Home(): React.ReactElement {
  return (
    <main>
      <Hero />
      <LocationHighlights />

      <SectionShell depth>
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            center
            eyebrow="Jelajahi"
            title="Semua yang kamu butuhkan, dalam satu tempat."
            subtitle="Setiap halaman dirancang untuk memandu dari sekadar lihat-lihat hingga jadi penghuni."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {explore.map((item, i) => (
              <Reveal key={item.href} index={i}>
                <Link
                  href={item.href}
                  className="group flex h-full flex-col rounded-3xl border border-line bg-surface p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-primary hover:shadow-card"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary-soft text-primary transition-colors group-hover:bg-accent group-hover:text-white">
                    <Icon name={item.icon as IconName} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-700">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-muted">{item.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-600 text-primary transition-colors group-hover:text-accent">
                    Buka halaman
                    <Icon
                      name="arrow-right"
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </SectionShell>

      <ProcessSteps />
      <TrustMarquee />
      <CtaForm />
    </main>
  );
}
