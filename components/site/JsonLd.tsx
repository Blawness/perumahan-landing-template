import { content } from "@/config/content.config";
import { env } from "@/lib/env";

/**
 * Schema.org structured data for the site. Surfaced as a JSON-LD script so
 * search engines can read the developer (Organization) and the project
 * (Residence) with per-unit offers. All values come from content.config.ts.
 */
export function JsonLd(): React.ReactElement {
  const base = env.NEXT_PUBLIC_SITE_URL ?? "https://anara.example.com";

  const parsePrice = (priceFrom: string) =>
    Number(priceFrom.replace(/\D/g, "")) || 0;

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${base}/#organization`,
    name: content.developer.name,
    legalName: content.developer.legalName,
    url: base,
    logo: `${base}/icon.svg`,
  };

  const residence = {
    "@context": "https://schema.org",
    "@type": "Residence",
    name: content.project.name,
    description: content.hero.description,
    url: base,
    image: content.hero.heroImage,
    address: {
      "@type": "PostalAddress",
      streetAddress: content.project.address,
      addressLocality: content.project.locationLabel,
      addressCountry: "ID",
    },
    developer: { "@id": `${base}/#organization` },
    numberOfAvailableAccommodationUnits: content.units.items.filter(
      (u) => u.status === "available",
    ).length,
    offers: content.units.items.map((u) => ({
      "@type": "Offer",
      name: u.name,
      price: parsePrice(u.priceFrom),
      priceCurrency: "IDR",
      availability:
        u.status === "soldout"
          ? "https://schema.org/SoldOut"
          : "https://schema.org/InStock",
      url: `${base}/tipe/${u.name
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "")}`,
    })),
  };

  const graph = [organization, residence];

  return (
    <script
      type="application/ld+json"
      // Content is derived only from the typed content.config.ts values.
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD must be injected as a raw script body
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
