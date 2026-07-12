import type { Metadata } from "next";
import { Amenities } from "@/components/sections/Amenities";
import { CtaForm } from "@/components/sections/CtaForm";
import { Testimonials } from "@/components/sections/Testimonials";
import { PageHeader } from "@/components/site/PageHeader";
import { content } from "@/config/content.config";

export const metadata: Metadata = {
  title: `Tentang Developer — ${content.project.name}`,
  description: content.footer.about,
  alternates: { canonical: "/tentang" },
};

export default function TentangPage(): React.ReactElement {
  return (
    <main>
      <PageHeader
        eyebrow="Tentang"
        title={`${content.developer.name}, di balik ${content.project.shortName}.`}
        subtitle={content.footer.about}
        parentLabel="Beranda"
        parentHref="/"
      />
      <Amenities />
      <Testimonials />
      <CtaForm />
    </main>
  );
}
