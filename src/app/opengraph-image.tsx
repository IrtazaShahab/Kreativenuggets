import { ImageResponse } from "next/og";

export const alt = "Kreative Nuggets — Turning Marketing Into Measurable Growth.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social share image (typographic; no logo until the official file is supplied). */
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
          padding: "72px 80px",
          background: "#073F40",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 34, fontWeight: 700 }}>
          Kreative Nuggets
          <div style={{ width: 12, height: 12, borderRadius: 12, background: "#F4C542", marginLeft: 10 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: "#F4C542", letterSpacing: 4, textTransform: "uppercase" }}>
            AI-Powered Growth Marketing
          </div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, marginTop: 24, maxWidth: 980 }}>
            Turning Marketing Into Measurable Growth.
          </div>
        </div>
        <div style={{ fontSize: 28, color: "rgba(255,255,255,0.65)" }}>Human-Led. AI-Powered. Growth-Focused.</div>
      </div>
    ),
    size,
  );
}
