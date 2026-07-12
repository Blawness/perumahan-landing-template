import type { Metadata } from "next";
import { CtaForm } from "@/components/sections/CtaForm";
import { Gallery } from "@/components/sections/Gallery";
import { PageHeader } from "@/components/site/PageHeader";
import { content } from "@/config/content.config";

export const metadata: Metadata = {
  title: `Galeri & Denah — ${content.project.name}`,
  description: content.gallery.subtitle,
};

export default function GaleriPage(): React.ReactElement {
  return (
    <main>
      <PageHeader
        eyebrow={content.gallery.eyebrow}
        title="Lihat lebih dekat rumah impianmu."
        subtitle={content.gallery.subtitle}
        parentLabel="Beranda"
        parentHref="/"
      />
      <Gallery />
      <CtaForm />
    </main>
  );
}
