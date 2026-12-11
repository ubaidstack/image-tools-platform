import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Default social preview image. Uses only the existing placeholder brand
 * name and tagline — no logo or domain is invented here.
 */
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
          padding: "72px",
          background:
            "radial-gradient(circle at 82% 8%, #7c5cff 0%, transparent 42%), radial-gradient(circle at 8% 100%, #1d4ed8 0%, transparent 46%), linear-gradient(145deg, #05030e 0%, #0b0718 58%, #12082a 100%)",
          color: "#f5f2ff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "64px",
              height: "64px",
              borderRadius: "18px",
              background: "linear-gradient(140deg, #c084fc, #7c5cff 50%, #3b82f6)",
              fontSize: "30px",
              fontWeight: 700,
              color: "#ffffff",
              boxShadow: "0 18px 40px -14px rgba(124,92,255,0.9)",
            }}
          >
            {siteConfig.shortName}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "26px",
              letterSpacing: "0.16em",
              fontWeight: 600,
              color: "rgba(245,242,255,0.9)",
            }}
          >
            {siteConfig.name.toUpperCase()}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "68px",
              fontWeight: 700,
              lineHeight: 1.08,
              maxWidth: "980px",
              letterSpacing: "-0.03em",
            }}
          >
            Your Images.{" "}
            <span style={{ color: "#b39dff" }}> Perfectly Optimized.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "28px",
              color: "#a8a1c4",
            }}
          >
            Compress · Resize · Convert · Edit — free in your browser
          </div>
        </div>

        <div style={{ display: "flex", gap: "16px" }}>
          {siteConfig.formats.map((format) => (
            <div
              key={format}
              style={{
                display: "flex",
                padding: "10px 24px",
                borderRadius: "999px",
                border: "1px solid rgba(255,255,255,0.18)",
                background: "rgba(255,255,255,0.05)",
                fontSize: "22px",
                fontWeight: 600,
                color: "#e2dcff",
              }}
            >
              {format}
            </div>
          ))}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 24px",
              borderRadius: "999px",
              border: "1px solid rgba(52,211,153,0.35)",
              background: "rgba(52,211,153,0.1)",
              fontSize: "22px",
              fontWeight: 600,
              color: "#6ee7b7",
            }}
          >
            100% private
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
