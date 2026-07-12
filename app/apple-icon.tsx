import { ImageResponse } from "next/og";
import { content } from "@/config/content.config";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: content.colors.primary,
      }}
    >
      <div
        style={{
          width: 128,
          height: 128,
          borderRadius: 30,
          background: "#ffffff",
          color: content.colors.primary,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 80,
          fontWeight: 800,
        }}
      >
        {content.project.shortName.charAt(0)}
      </div>
    </div>,
    { ...size },
  );
}
