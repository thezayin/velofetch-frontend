import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "VeloFetch — Fast Video & Media Downloader";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const platforms = ["YouTube", "TikTok", "Instagram", "Facebook", "X / Twitter"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "radial-gradient(circle at 85% 15%, rgba(16, 185, 129, 0.22), transparent 45%), linear-gradient(145deg, #09090b 0%, #111827 100%)",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                background: "#10b981",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#09090b",
                fontSize: "24px",
                fontWeight: 800,
              }}
            >
              V
            </div>
            <span
              style={{
                fontSize: "28px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              VeloFetch
            </span>
          </div>

          <div
            style={{
              padding: "8px 18px",
              borderRadius: "999px",
              border: "1px solid rgba(16, 185, 129, 0.4)",
              background: "rgba(16, 185, 129, 0.12)",
              color: "#6ee7b7",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            1080p MP4 • Watermark-Free • Instant
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "940px",
          }}
        >
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            Fast Video & Media Downloader
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#a1a1aa",
            }}
          >
            Inspect formats and download public videos and audio directly in your browser—no extensions or login required.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
          }}
        >
          {platforms.map((platform) => (
            <div
              key={platform}
              style={{
                padding: "10px 20px",
                borderRadius: "12px",
                background: "rgba(39, 39, 42, 0.85)",
                border: "1px solid rgba(63, 63, 70, 0.9)",
                color: "#e4e4e7",
                fontSize: "20px",
                fontWeight: 600,
              }}
            >
              {platform}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
