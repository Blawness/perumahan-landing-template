import type { Metadata } from "next";
import { CtaForm } from "@/components/sections/CtaForm";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { SectionShell } from "@/components/site/SectionShell";
import { Button } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/icon";
import { content } from "@/config/content.config";
import { buildInterestLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: `Kontak — ${content.project.name}`,
  description: content.cta.description,
  alternates: { canonical: "/kontak" },
};

export default function KontakPage(): React.ReactElement {
  const waHref = buildInterestLink(
    content.contact.whatsappNumber,
    content.whatsapp.contact,
    { short: content.project.shortName, name: content.project.name },
  );

  return (
    <main>
      <PageHeader
        eyebrow="Kontak"
        title="Siap diajak ngobrol?"
        subtitle="Isi form singkat, atau hubungi langsung lewat WhatsApp. Tim marketing responsif di jam kerja."
        parentLabel="Beranda"
        parentHref="/"
      />
      <CtaForm />

      <SectionShell depth>
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-line shadow-card">
              <iframe
                title={`Peta lokasi ${content.project.name}`}
                className="h-72 w-full lg:h-[420px]"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={content.contact.mapsEmbedUrl}
              />
            </div>
          </Reveal>

          <Reveal index={1} className="flex flex-col justify-center">
            <p className="eyebrow-num">
              <span className="idx">+</span> Info Kontak
            </p>
            <h2 className="section-title">Kunjungi sales office kami.</h2>
            <ul className="mt-6 space-y-3 text-sm">
              {content.footer.contact.map((item) => (
                <li key={item.label} className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary-soft text-primary">
                    <Icon name={item.icon as IconName} className="h-5 w-5" />
                  </span>
                  <span className="text-ink">{item.label}</span>
                </li>
              ))}
            </ul>
            <Button
              asChild
              variant="wa"
              className="mt-7 w-full justify-center sm:w-auto"
            >
              <a href={waHref} target="_blank" rel="noopener">
                <Icon name="message-circle" className="h-5 w-5" />
                Chat via WhatsApp
              </a>
            </Button>
          </Reveal>
        </div>
      </SectionShell>
    </main>
  );
}
