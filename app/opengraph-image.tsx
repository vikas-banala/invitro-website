import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "INVITRO — Cultivating the Future of Natural Science";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f6f1e8",
          color: "#1b3d2f",
          padding: 72,
        }}
      >
        <div style={{ fontSize: 22, letterSpacing: "0.4em" }}>INVITRO</div>
        <div style={{ fontSize: 64, fontWeight: 300, lineHeight: 1.05, maxWidth: 900 }}>
          Cultivating the Future of Natural Science
        </div>
        <div style={{ fontSize: 24, color: "#2c2a26" }}>
          Plant science · Mycology · Natural compounds
        </div>
      </div>
    ),
    size,
  );
}
