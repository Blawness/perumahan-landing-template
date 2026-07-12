import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/sections/Gallery";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/icon";
import { content } from "@/config/content.config";
import { unitSlug } from "@/lib/slug";
import {
  buildInterestLink,
  buildUnitInquiryMessage,
  buildWaitlistMessage,
  buildWhatsAppLink,
} from "@/lib/whatsapp";

export function generateStaticParams(): { slug: string }[] {
  return content.units.items.map((u) => ({ slug: unitSlug(u.name) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const unit = content.units.items.find((u) => unitSlug(u.name) === slug);
  if (!unit) return { title: content.project.name };
  return {
    title: `${unit.name} — ${content.project.name}`,
    description: unit.description,
    alternates: { canonical: `/tipe/${slug}` },
  };
}

export default async function UnitDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<React.ReactElement> {
  const { slug } = await params;
  const unit = content.units.items.find((u) => unitSlug(u.name) === slug);
  if (!unit) notFound();

  const soldout = unit.status === "soldout";
  const inquiryHref = buildWhatsAppLink(
    content.contact.whatsappNumber,
    soldout
      ? buildWaitlistMessage({
          projectShortName: content.project.shortName,
          unitType: unit.name,
          priceFrom: unit.priceFrom,
        })
      : buildUnitInquiryMessage({
          projectShortName: content.project.shortName,
          unitType: unit.name,
          priceFrom: unit.priceFrom,
        }),
  );
  const surveyHref = buildInterestLink(
    content.contact.whatsappNumber,
    content.whatsapp.survey,
    { short: content.project.shortName, name: content.project.name },
  );

  const specs: { icon: string; label: string; value: string }[] = [
    { icon: "home", label: "Tipe", value: unit.name },
    { icon: "bed-double", label: "Kamar & KM", value: unit.rooms },
    { icon: "maximize", label: "Luas Tanah", value: unit.landArea },
    { icon: "building-2", label: "Luas Bangunan", value: unit.buildingArea },
  ];

  const others = content.units.items.filter((u) => u.name !== unit.name);

  return (
    <main>
      {/* Breadcrumb */}
      <div className="border-b border-line bg-surface/70">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-5 py-4 text-sm text-muted lg:px-8">
          <Link href="/" className="transition-colors hover:text-primary">
            Beranda
          </Link>
          <Icon name="chevron-right" className="h-4 w-4 opacity-50" />
          <Link href="/tipe" className="transition-colors hover:text-primary">
            Tipe Unit
          </Link>
          <Icon name="chevron-right" className="h-4 w-4 opacity-50" />
          <span className="font-600 text-ink">{unit.name}</span>
        </div>
      </div>

      {/* Hero split */}
      <section className="bg-depth">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
          <Reveal className="overflow-hidden rounded-3xl border border-line shadow-card">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={unit.image}
                alt={`Tampak ${unit.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal index={1}>
            <span className="meta-pill">
              <Icon
                name={soldout ? "bell" : "check-circle"}
                className="h-4 w-4 text-accent"
              />
              {soldout ? "Habis Terjual" : "Tersedia"}
            </span>
            <h1 className="mt-4 font-display text-4xl font-900 leading-tight text-ink sm:text-5xl">
              {unit.name}
            </h1>
            <p className="mt-3 max-w-md text-muted">{unit.description}</p>

            <div className="mt-6 rounded-2xl border border-line bg-surface p-5">
              <p className="text-xs uppercase tracking-wide text-muted">
                Harga mulai dari
              </p>
              <p className="price">{unit.priceFrom}</p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {specs.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-line bg-surface p-3 text-center"
                >
                  <Icon
                    name={s.icon as IconName}
                    className="mx-auto h-5 w-5 text-primary"
                  />
                  <p className="mt-1.5 text-[11px] uppercase tracking-wide text-muted">
                    {s.label}
                  </p>
                  <p className="text-sm font-700 text-ink">{s.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              {soldout ? (
                <Button asChild variant="soldout" className="justify-center">
                  <a href={inquiryHref} target="_blank" rel="noopener">
                    <Icon name="bell" className="h-5 w-5" />
                    Daftar Waitlist
                  </a>
                </Button>
              ) : (
                <Button asChild variant="wa" className="justify-center">
                  <a href={inquiryHref} target="_blank" rel="noopener">
                    <Icon name="message-circle" className="h-5 w-5" />
                    Tanya Tipe Ini
                  </a>
                </Button>
              )}
              <Button asChild variant="primary" className="justify-center">
                <a href={surveyHref} target="_blank" rel="noopener">
                  <Icon name="calendar-check" className="h-5 w-5" />
                  Jadwalkan Survey
                </a>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <Gallery />

      {/* Other types */}
      <section className="section-shell bg-surface">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal>
            <p className="eyebrow-num">
              <span className="idx">+</span> Tipe Lainnya
            </p>
            <h2 className="section-title">Masih cari yang pas?</h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {others.map((o, i) => (
              <Reveal key={o.name} index={i}>
                <Link
                  href={`/tipe/${unitSlug(o.name)}`}
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-card"
                >
                  <Image
                    src={o.image}
                    alt={o.name}
                    width={96}
                    height={80}
                    className="h-20 w-24 flex-shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-display text-lg font-700">{o.name}</p>
                    <p className="text-sm text-muted">{o.priceFrom}</p>
                  </div>
                  <Icon
                    name="arrow-right"
                    className="h-5 w-5 text-primary transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="outline">
              <Link href="/tipe">
                <Icon name="chevron-left" className="h-4 w-4" />
                Lihat Semua Tipe
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
