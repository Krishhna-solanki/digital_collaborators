import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Digital Collaborators — Your Vision. Our Digital Expertise.";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(135deg, #000c3e 0%, #071638 55%, #1e1b4b 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ position: "absolute", right: -140, top: -180, width: 520, height: 520, borderRadius: 999, background: "radial-gradient(circle, rgba(34,211,238,0.45), rgba(34,211,238,0) 70%)" }} />
        <div style={{ position: "absolute", right: 120, bottom: -260, width: 560, height: 560, borderRadius: 999, background: "radial-gradient(circle, rgba(124,58,237,0.55), rgba(124,58,237,0) 70%)" }} />
        <div style={{ display: "flex", fontSize: 110, fontWeight: 800, letterSpacing: -2 }}>
          <span style={{ color: "#7c3aed" }}>D</span>
          <span style={{ color: "#22d3ee" }}>C</span>
        </div>
        <div style={{ fontSize: 64, fontWeight: 700, marginTop: 24 }}>Digital Collaborators</div>
        <div style={{ fontSize: 34, marginTop: 18, color: "#a5f3fc" }}>
          Your Vision. Our Digital Expertise.
        </div>
        <div style={{ fontSize: 26, marginTop: 42, color: "#c7d2fe" }}>
          Websites · Branding · Social Media · SEO · Automation
        </div>
      </div>
    ),
    size,
  );
}
