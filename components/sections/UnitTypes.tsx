import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { content } from "@/config/content.config";
import { unitSlug } from "@/lib/slug";
import { cn } from "@/lib/utils";
import {
  buildInterestLink,
  buildUnitInquiryMessage,
  buildWaitlistMessage,
  buildWhatsAppLink,
} from "@/lib/whatsapp";

/**
 * `showHeading` lets a route that already introduces the section with a
 * <PageHeader> drop the in-section heading — otherwise the same title and
 * subtitle render twice on the page.
 */
export function UnitTypes({
  showHeading = true,
}: {
  showHeading?: boolean;
}): React.ReactElement {
  const { units } = content;

  return (
    <section id="tipe" className="bg-surface py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {showHeading ? (
          <Reveal className="text-center">
            <p className="eyebrow-num center">
              <span className="idx">02</span> {units.eyebrow}
            </p>
            <h2 className="section-title">{units.title}</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">{units.subtitle}</p>
          </Reveal>
        ) : null}

        <div
          className={cn(
            "grid gap-7 md:grid-cols-2 lg:grid-cols-3",
            showHeading && "mt-14",
          )}
        >
          {units.items.map((u, i) => {
            const soldout = u.status === "soldout";
            const waHref = soldout
              ? buildWhatsAppLink(
                  content.contact.whatsappNumber,
                  buildWaitlistMessage({
                    projectShortName: content.project.shortName,
                    unitType: u.name,
                    priceFrom: u.priceFrom,
                  }),
                )
              : buildWhatsAppLink(
                  content.contact.whatsappNumber,
                  buildUnitInquiryMessage({
                    projectShortName: content.project.shortName,
                    unitType: u.name,
                    priceFrom: u.priceFrom,
                  }),
                );
            return (
              <Reveal key={u.name} className="unit-card" index={i}>
                <div className="unit-media">
                  <Image
                    src={u.image}
                    alt={`Interior ${u.name}`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  />
                  <span
                    className={
                      soldout ? "unit-tag-soldout" : "unit-tag-available"
                    }
                  >
                    {soldout ? "Habis" : "Tersedia"}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-display text-2xl font-700">
                      <Link
                        href={`/tipe/${unitSlug(u.name)}`}
                        className="transition-colors hover:text-primary"
                      >
                        {u.name}
                      </Link>
                    </h3>
                    <span className="text-xs font-600 text-muted">
                      {u.rooms}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    {u.landArea} · {u.buildingArea}
                  </p>
                  <p className="mt-4 text-sm text-muted">{u.description}</p>
                  <div className="mt-5 border-t border-line pt-4">
                    <p className="text-xs uppercase tracking-wide text-muted">
                      Harga mulai dari
                    </p>
                    <p className="price">{u.priceFrom}</p>
                  </div>
                  <Link
                    href={`/tipe/${unitSlug(u.name)}`}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-600 text-primary transition-colors hover:text-accent"
                  >
                    Lihat detail unit
                    <Icon name="arrow-right" className="h-4 w-4" />
                  </Link>
                  {soldout ? (
                    <Button
                      asChild
                      variant="soldout"
                      className="mt-5 w-full justify-center"
                    >
                      <a href={waHref} target="_blank" rel="noopener">
                        <Icon name="bell" className="h-4 w-4" />
                        Daftar Waitlist
                      </a>
                    </Button>
                  ) : (
                    <Button
                      asChild
                      variant="wa"
                      className="mt-5 w-full justify-center"
                    >
                      <a href={waHref} target="_blank" rel="noopener">
                        <Icon name="message-circle" className="h-4 w-4" />
                        {`Tanya ${u.name}`}
                      </a>
                    </Button>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-muted">
          {units.footnote}{" "}
          <a
            href={buildInterestLink(
              content.contact.whatsappNumber,
              content.whatsapp.promo,
              { short: content.project.shortName, name: content.project.name },
            )}
            target="_blank"
            rel="noopener"
            className="font-600 text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
          >
            chat kami
          </a>
          .
        </p>
      </div>
    </section>
  );
}
