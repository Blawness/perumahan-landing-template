import type { Metadata } from "next";
import { CtaForm } from "@/components/sections/CtaForm";
import { UnitTypes } from "@/components/sections/UnitTypes";
import { PageHeader } from "@/components/site/PageHeader";
import { content } from "@/config/content.config";

export const metadata: Metadata = {
  title: `Tipe Unit — ${content.project.name}`,
  description: content.units.subtitle,
  alternates: { canonical: "/tipe" },
};

export default function TipePage(): React.ReactElement {
  return (
    <main>
      <PageHeader
        eyebrow={content.units.eyebrow}
        title={content.units.title}
        subtitle={content.units.subtitle}
        parentLabel="Beranda"
        parentHref="/"
      />
      <UnitTypes showHeading={false} />
      <CtaForm />
    </main>
  );
}
