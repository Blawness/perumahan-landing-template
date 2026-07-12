import { ImageResponse } from "next/og";
import { content } from "@/config/content.config";

export const alt = `${content.project.name} — ${content.hero.headlineLead} ${content.hero.headlineHighlight}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const { colors, project, hero } = content;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px",
        background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primaryDark} 100%)`,
        color: "#ffffff",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 34,
            fontWeight: 700,
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: "#ffffff",
              color: colors.primary,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 800,
              marginRight: 16,
            }}
          >
            {project.shortName.charAt(0)}
          </div>
          {project.shortName}
          <span style={{ color: colors.accent }}>. </span>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 22,
            padding: "10px 20px",
            borderRadius: 999,
            background: "rgba(255,255,255,0.12)",
            border: `1px solid ${colors.accent}`,
            color: colors.accent,
            fontWeight: 700,
          }}
        >
          {project.locationLabel}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "baseline",
            fontSize: 30,
            opacity: 0.85,
            fontWeight: 500,
          }}
        >
          {hero.headlineLead}{" "}
          <span style={{ color: colors.accent, fontStyle: "italic" }}>
            {hero.headlineHighlight}
          </span>
        </div>
      </div>

      <div style={{ display: "flex", gap: 20 }}>
        {hero.stats.map((s) => (
          <div
            key={s.label}
            style={{
              display: "flex",
              flexDirection: "column",
              padding: "18px 28px",
              borderRadius: 20,
              background: "rgba(255,255,255,0.10)",
              border: "1px solid rgba(255,255,255,0.18)",
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: 44,
                fontWeight: 800,
                lineHeight: 1,
              }}
            >
              {s.value.toLocaleString("id-ID")}
              {s.suffix}
            </div>
            <div
              style={{
                marginTop: 8,
                fontSize: 20,
                opacity: 0.75,
                fontWeight: 500,
              }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </div>,
    { ...size },
  );
}
