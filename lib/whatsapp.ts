/**
 * WhatsApp deep-link builder.
 *
 * Centralises the wa.me formatting so every CTA across the site builds a
 * correctly-encoded link from the same source. Components must never
 * hardcode the number or hand-roll encodeURIComponent — they call these
 * helpers with copy pulled from content.config.ts.
 */

/** WhatsApp number in international format, digits only (no "+"). */
export type WhatsAppNumber = string;

/** Build a wa.me deep link from a raw message string. */
export function buildWhatsAppLink(
  number: WhatsAppNumber,
  message: string,
): string {
  const trimmed = message.trim();
  return `https://wa.me/${number}?text=${encodeURIComponent(trimmed)}`;
}

/**
 * Build a lead-form WhatsApp message from structured lead data.
 * Mirrors the mockup's leadForm() payload so the marketing team receives a
 * consistent, scannable message.
 */
export function buildLeadMessage(params: {
  projectShortName: string;
  projectName: string;
  nama: string;
  hp: string;
  tipe: string;
}): string {
  const { projectShortName, projectName, nama, hp, tipe } = params;
  const minat = tipe || "Belum pasti";
  return [
    `Halo ${projectShortName}, saya tertarik dengan ${projectName}.`,
    `Nama: ${nama}`,
    `No. HP: ${hp}`,
    `Minat tipe: ${minat}`,
    "Mohon info unit & promo terbaik. Terima kasih.",
  ].join("\n");
}

/**
 * Build a per-unit-type WhatsApp enquiry message (used by UnitTypes cards).
 */
export function buildUnitInquiryMessage(params: {
  projectShortName: string;
  unitType: string;
  priceFrom: string;
}): string {
  const { projectShortName, unitType, priceFrom } = params;
  return `Halo ${projectShortName}, saya tertarik dengan ${unitType} (dari ${priceFrom}). Boleh info ketersediaan unit & cicilan?`;
}

/**
 * Build a waitlist enquiry for a sold-out unit type (used by UnitTypes cards
 * and the unit detail page).
 */
export function buildWaitlistMessage(params: {
  projectShortName: string;
  unitType: string;
  priceFrom: string;
}): string {
  const { projectShortName, unitType, priceFrom } = params;
  return `Halo ${projectShortName}, tipe ${unitType} (dari ${priceFrom}) sudah habis terjual. Boleh saya daftarkan ke waitlist / info unit pengganti?`;
}

/**
 * Fill a message template containing `{short}` / `{name}` placeholders
 * with the project's short name and full name.
 */
export function fillTemplate(
  template: string,
  vars: { short: string; name: string },
): string {
  return template
    .replaceAll("{short}", vars.short)
    .replaceAll("{name}", vars.name);
}

/**
 * Generic "I'm interested" enquiry used by the nav, footer and floating
 * WhatsApp button. Returns a fully-built wa.me link.
 */
export function buildInterestLink(
  number: WhatsAppNumber,
  template: string,
  vars: { short: string; name: string },
): string {
  return buildWhatsAppLink(number, fillTemplate(template, vars));
}

/**
 * Build a KPR simulation WhatsApp message (used by MortgageCalculator).
 */
export function buildKprMessage(params: {
  projectShortName: string;
  harga: string;
  dpPercent: number;
  dpAmount: string;
  tenorYears: number;
  cicilan: string;
}): string {
  const { projectShortName, harga, dpPercent, dpAmount, tenorYears, cicilan } =
    params;
  return [
    `Halo ${projectShortName}, saya mau mengajukan simulasi KPR:`,
    `• Harga unit: ${harga}`,
    `• DP ${dpPercent}% (${dpAmount})`,
    `• Tenor ${tenorYears} tahun`,
    `• Estimasi cicilan: ${cicilan}/bulan`,
    "Mohon info kelanjutannya. Terima kasih.",
  ].join("\n");
}
