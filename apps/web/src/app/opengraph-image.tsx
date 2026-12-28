import { ImageResponse } from "next/og";

export const alt = "Dalre — SUBIN YOO, Frontend Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background: "#f8f8f8",
          padding: 64,
        }}
      >
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: 1,
            background: "#fcf5ef",
            border: "2px solid rgba(31,38,27,0.12)",
            borderRadius: 28,
            padding: "72px 64px 48px",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -20,
              left: 56,
              display: "flex",
              background: "#dfe8cf",
              color: "#1f261b",
              fontSize: 26,
              padding: "10px 28px",
              transform: "rotate(-3deg)",
            }}
          >
            Portfolio 2026
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 140,
                color: "#1f261b",
                letterSpacing: "-0.04em",
                lineHeight: 1,
              }}
            >
              Dalre
            </div>
            <div style={{ fontSize: 46, color: "#1f261b", marginTop: 28 }}>
              SUBIN YOO · Frontend Developer
            </div>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: 26,
            }}
          >
            <div style={{ color: "#4d7a3a" }}>
              Design System · Monorepo · KWCAG 2.2
            </div>
            <div style={{ color: "rgba(31,38,27,0.72)" }}>
              atelier-dalre.vercel.app
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
