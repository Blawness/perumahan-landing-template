import type { Metadata } from "next";
import { CtaForm } from "@/components/sections/CtaForm";
import { Faq } from "@/components/sections/Faq";
import { MortgageCalculator } from "@/components/sections/MortgageCalculator";
import { PageHeader } from "@/components/site/PageHeader";
import { content } from "@/config/content.config";

export const metadata: Metadata = {
  title: `Simulasi KPR — ${content.project.name}`,
  description: content.kpr.note,
  alternates: { canonical: "/kpr" },
};

export default function KprPage(): React.ReactElement {
  return (
    <main>
      <PageHeader
        eyebrow={content.kpr.eyebrow}
        title="Rencanakan kepemilikan tanpa tebak-tebakan."
        subtitle="Hitung sendiri estimasi cicilan bulanan, lalu langsung ajukan lewat WhatsApp."
        parentLabel="Beranda"
        parentHref="/"
      />
      <MortgageCalculator />
      <Faq />
      <CtaForm />
    </main>
  );
}
