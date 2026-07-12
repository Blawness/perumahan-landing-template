/** Build a URL slug from a unit-type name, e.g. "Tipe 36/72" → "tipe-36-72". */
export function unitSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
