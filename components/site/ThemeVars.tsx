import type { ColorTokens } from "@/config/content.config";

/**
 * Emits the per-client brand color tokens as CSS custom properties on
 * :root so the entire theme (Tailwind utilities + legacy CSS classes in
 * globals.css) is driven by content.config.ts. This is what lets a
 * rebrand be a config change rather than a redesign.
 */
export function ThemeVars({
  colors,
}: {
  colors: ColorTokens;
}): React.ReactElement {
  const css = `:root{${Object.entries(colors)
    .map(
      ([k, v]) => `--color-${k.replace(/([A-Z])/g, "-$1").toLowerCase()}:${v}`,
    )
    .join(";")}}`;
  // Content is generated only from the typed color tokens in content.config.ts,
  // so the injected CSS is safe by construction.
  // biome-ignore lint/security/noDangerouslySetInnerHtml: CSS variables are built from typed config only
  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}
