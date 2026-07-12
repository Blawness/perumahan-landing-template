import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

/**
 * Per-client environment variables, validated at build/runtime.
 * These are the only values that are NOT allowed to live in
 * content.config.ts (they are secrets / deployment-specific).
 *
 * See .env.example for the dummy values used by the Anara Residence demo.
 */
export const env = createEnv({
  /**
   * Server-side env vars — none required for v1 (static, accountless).
   * Reserved for a future v2 (Drizzle/Neon lead storage, Better Auth).
   */
  server: {},
  client: {
    NEXT_PUBLIC_WHATSAPP_NUMBER: z
      .string()
      .min(8)
      .describe(
        "WhatsApp destination number in international format, digits only (no +, spaces, or dashes).",
      ),
    NEXT_PUBLIC_MAPS_EMBED_URL: z
      .string()
      .url()
      .describe("Google Maps iframe embed URL for the project location."),
    NEXT_PUBLIC_SITE_URL: z
      .string()
      .url()
      .optional()
      .describe(
        "Absolute production URL of the site (no trailing slash). Used for canonical URLs, sitemap, robots and OpenGraph image URLs.",
      ),
  },
  runtimeEnv: {
    NEXT_PUBLIC_WHATSAPP_NUMBER: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
    NEXT_PUBLIC_MAPS_EMBED_URL: process.env.NEXT_PUBLIC_MAPS_EMBED_URL,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  },
  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
});
