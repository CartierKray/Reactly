import { ImageResponse } from "next/og";

import { person } from "@/data/cv";
import { ogFonts } from "@/lib/og-fonts";

export const alt = `${person.name} — ${person.positioning.join(" · ")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0b0c",
          color: "#f2f0eb",
          padding: "64px 72px",
          fontFamily: "Sans",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 20, letterSpacing: 4, textTransform: "uppercase", color: "#a7aaac" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 12, height: 12, borderRadius: 12, background: "#4cc9b6" }} />
            {person.location}
          </div>
          <div style={{ display: "flex" }}>Portfolio & CV</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontFamily: "Serif", fontSize: 150, lineHeight: 0.92, letterSpacing: -3 }}>Krishan</div>
          <div style={{ display: "flex", fontFamily: "Serif", fontStyle: "italic", fontSize: 150, lineHeight: 0.92, letterSpacing: -3, color: "#4cc9b6" }}>
            Ramdin
          </div>
        </div>

        <div style={{ display: "flex", borderTop: "1px solid rgba(255,255,255,0.14)", paddingTop: 28, gap: 28, fontSize: 24, fontWeight: 500, letterSpacing: 2.5, textTransform: "uppercase" }}>
          {person.positioning.map((p, i) => (
            <div key={p} style={{ display: "flex", alignItems: "center", gap: 28 }}>
              {i > 0 ? <div style={{ width: 1, height: 22, background: "rgba(255,255,255,0.3)" }} /> : null}
              {p}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
