import { ImageResponse } from "next/og";

export const alt = "GDG on Campus SOIT RGPV | Sponsorship & Partnership 2027";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#17233B",
          padding: "72px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top 4-color bar */}
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <div style={{ width: 16, height: 16, borderRadius: 999, background: "#4285F4" }} />
          <div style={{ width: 16, height: 16, borderRadius: 999, background: "#EA4335" }} />
          <div style={{ width: 16, height: 16, borderRadius: 999, background: "#FBBC05" }} />
          <div style={{ width: 16, height: 16, borderRadius: 999, background: "#34A853" }} />
          <span
            style={{
              marginLeft: 12,
              fontSize: 20,
              letterSpacing: 3,
              color: "#CBD5E1",
              fontWeight: 600,
            }}
          >
            GDG ON CAMPUS · SOIT RGPV · BHOPAL
          </span>
        </div>

        {/* Main title */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 960 }}>
          <div
            style={{
              fontSize: 74,
              fontWeight: 700,
              lineHeight: 1.05,
              color: "#FFFFFF",
              letterSpacing: -2,
            }}
          >
            Build the next generation of tech talent.
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 28,
              color: "#94A3B8",
              lineHeight: 1.4,
            }}
          >
            Sponsorship &amp; Partnership Opportunities · Community Orientation Event
          </div>
        </div>

        {/* Footer meta */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: 28,
            color: "#E2E8F0",
            fontSize: 24,
            fontWeight: 600,
          }}
        >
          <span>08 January 2027 · SOIT, RGPV Bhopal</span>
          <span style={{ color: "#4285F4" }}>~200 Expected Students</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
