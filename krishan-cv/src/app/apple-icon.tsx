import { ImageResponse } from "next/og";

import { ogFonts } from "@/lib/og-fonts";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0b0c",
          fontFamily: "Serif",
          fontStyle: "italic",
          fontSize: 104,
          color: "#f2f0eb",
          letterSpacing: -2,
        }}
      >
        K<span style={{ color: "#4cc9b6" }}>R</span>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
