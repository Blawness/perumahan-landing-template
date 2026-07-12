import Image from "next/image";
import Link from "next/link";
import { CountUp } from "@/components/site/CountUp";
import { HeroParallax } from "@/components/site/HeroParallax";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/icon";
import { content } from "@/config/content.config";
import { unitSlug } from "@/lib/slug";
import {
  buildInterestLink,
  buildUnitInquiryMessage,
  buildWhatsAppLink,
} from "@/lib/whatsapp";

export function Hero(): React.ReactElement {
  const { hero, project, units } = content;
  const surveyHref = buildInterestLink(
    content.contact.whatsappNumber,
    content.whatsapp.survey,
    {
      short: project.shortName,
      name: project.name,
    },
  );
  const chatHref = buildInterestLink(
    content.contact.whatsappNumber,
    content.whatsapp.interest,
    {
      short: project.shortName,
      name: project.name,
    },
  );

  const featured = units.items[0];

  return (
    <section id="hero" className="relative overflow-hidden">
      <HeroParallax image={hero.heroImage} />

      <div className="mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-center px-5 pb-14 pt-28 lg:px-8 lg:pt-32">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Copy column */}
          <div className="max-w-2xl">
            <Reveal immediate>
              <span className="eyebrow-rule">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-600 uppercase tracking-widest text-white backdrop-blur">
                  <Icon name="map-pin" className="h-3.5 w-3.5 text-accent" />
                  {hero.badge}
                </span>
              </span>
              <h1 className="mt-6 font-display text-4xl font-900 leading-[1.05] text-white sm:text-5xl lg:text-6xl">
                {hero.headlineLead}{" "}
                <span className="hl">{hero.headlineHighlight}</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                {hero.description}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button asChild variant="primary" size="lg">
                  <a href={surveyHref} target="_blank" rel="noopener">
                    <Icon name="calendar-check" className="h-5 w-5" />
                    {hero.primaryCtaLabel}
                  </a>
                </Button>
                <Button asChild variant="ghostLight" size="lg">
                  <a href={chatHref} target="_blank" rel="noopener">
                    <Icon name="message-circle" className="h-5 w-5" />
                    {hero.secondaryCtaLabel}
                  </a>
                </Button>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-2 text-white/80">
                {hero.legalBadges.map((b) => (
                  <span key={b.label} className="legal-badge" title={b.title}>
                    <Icon name={b.icon as IconName} className="h-3.5 w-3.5" />
                    {b.label}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal immediate className="mt-12 max-w-3xl" index={1}>
              <div className="glass-bar rounded-2xl p-5 sm:p-6">
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {hero.stats.map((s) => (
                    <div key={s.label} className="text-center">
                      <p className="stat-num">
                        {s.animate ? (
                          <CountUp value={s.value} suffix={s.suffix} />
                        ) : (
                          <span>
                            {s.value.toLocaleString("id-ID")}
                            {s.suffix}
                          </span>
                        )}
                      </p>
                      <p className="mt-1 text-[11px] uppercase tracking-wide text-white/70">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Floating glass feature card (desktop) */}
          <Reveal immediate className="hidden lg:block" index={2}>
            <div className="float-card ml-auto w-full max-w-sm">
              <div className="glass-card overflow-hidden rounded-3xl">
                <div className="relative h-44">
                  <Image
                    src={featured.image}
                    alt={`Tipe ${featured.name}`}
                    fill
                    sizes="24rem"
                    className="object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-700 text-white shadow-soft">
                    Tipe Terpopuler
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-display text-2xl font-700 text-white">
                      {featured.name}
                    </h3>
                    <span className="text-xs font-600 text-white/70">
                      {featured.rooms}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-white/70">
                    {featured.landArea} · {featured.buildingArea}
                  </p>
                  <p className="mt-4 text-xs uppercase tracking-wide text-white/60">
                    Harga mulai dari
                  </p>
                  <p className="font-display text-2xl font-700 text-white">
                    {featured.priceFrom}
                  </p>
                  <div className="mt-5 flex flex-col gap-2">
                    <Button
                      asChild
                      variant="accent"
                      className="w-full justify-center"
                    >
                      <Link href={`/tipe/${unitSlug(featured.name)}`}>
                        <Icon name="arrow-right" className="h-4 w-4" />
                        Lihat Detail
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant="wa"
                      className="w-full justify-center"
                    >
                      <a
                        href={buildWhatsAppLink(
                          content.contact.whatsappNumber,
                          buildUnitInquiryMessage({
                            projectShortName: project.shortName,
                            unitType: featured.name,
                            priceFrom: featured.priceFrom,
                          }),
                        )}
                        target="_blank"
                        rel="noopener"
                      >
                        <Icon name="message-circle" className="h-4 w-4" />
                        Tanya Tipe Ini
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <a
        href="#lokasi"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-white/70 lg:flex"
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <Icon name="chevron-down" className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
