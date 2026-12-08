import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #F5F7FB 0%, #E0E7FF 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            marginBottom: 28,
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: "linear-gradient(135deg, #0F172A 0%, #4F46E5 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
          </div>
          <span
            style={{
              fontSize: 56,
              fontWeight: 800,
              color: "#0F172A",
              letterSpacing: "-0.03em",
            }}
          >
            VeloFetch
          </span>
        </div>
        <div
          style={{
            fontSize: 36,
            fontWeight: 700,
            color: "#334155",
            textAlign: "center",
            maxWidth: 860,
          }}
        >
          Download Any Video. Pure. Instant.
        </div>
        <div
          style={{
            marginTop: 18,
            fontSize: 22,
            color: "#4F46E5",
            fontWeight: 600,
          }}
        >
          TikTok (No Watermark) • Instagram Reels • YouTube 4K • X / Twitter
        </div>
      </div>
    ),
    { ...size }
  );
}
