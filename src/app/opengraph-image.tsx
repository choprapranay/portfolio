import { ImageResponse } from "next/og";

export const alt = "Pranay Chopra: CS @ U of T, Data Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f3efe6",
          color: "#161513",
          padding: 80,
        }}
      >
        <div style={{ fontSize: 30, letterSpacing: 6, color: "#7a7466", textTransform: "uppercase" }}>
          Data, DJ, Fintech, CS @ U of T
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 180, fontWeight: 900, lineHeight: 0.9, letterSpacing: -8 }}>
          <span>Pranay</span>
          <span style={{ color: "#800020" }}>Chopra.</span>
        </div>
      </div>
    ),
    size,
  );
}
