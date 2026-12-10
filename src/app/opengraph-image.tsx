import { ImageResponse } from "next/og";
import { site } from "@/data/portfolio";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "radial-gradient(ellipse at 80% 0%, #0b3a5c 0%, #081225 45%, #050816 100%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              border: "2px solid #00cfff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
              boxShadow: "0 0 40px rgba(0,207,255,0.6)",
            }}
          >
            PI
          </div>
          <div style={{ fontSize: 28, color: "#a8b3cf" }}>codebypakeeza</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 108, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>{site.name}</div>
          <div style={{ fontSize: 44, color: "#00cfff", marginTop: 20 }}>{site.role}</div>
          <div style={{ fontSize: 26, color: "#a8b3cf", marginTop: 26 }}>
            Next.js · React · TypeScript · PostgreSQL · PHP · Kotlin · Flutter
          </div>
        </div>
        <div style={{ display: "flex", height: 4, width: 360, background: "linear-gradient(90deg,#00cfff,#7ae9ff,transparent)" }} />
      </div>
    ),
    size,
  );
}
