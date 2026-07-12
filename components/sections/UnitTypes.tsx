import Link from "next/link";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { content } from "@/config/content.config";
import { unitSlug } from "@/lib/slug";
import {
  buildInterestLink,
  buildUnitInquiryMessage,
  buildWhatsAppLink,
} from "@/lib/whatsapp";

export function UnitTypes(): React.ReactElement {
  const { units } = content;

  return (
    <section id="tipe" className="bg-surface py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="text-center">
          <p className="eyebrow-num center">
            <span className="idx">02</span> {units.eyebrow}
          </p>
          <h2 className="section-title">{units.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">{units.subtitle}</p>
        </Reveal>

        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {units.items.map((u, i) => {
            const soldout = u.status === "soldout";
            const waHref = soldout
              ? "#"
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
                  <img
                    src={u.image}
                    alt={`Interior ${u.name}`}
                    loading="lazy"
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
                      variant="soldout"
                      className="mt-5 w-full justify-center"
                      disabled
                    >
                      <Icon name="bell" className="h-4 w-4" />
                      Daftar Waitlist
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
