import type { NextConfig } from "next";

const apiBase =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";
const posthogHost =
  process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";

let sentryOrigin = "";
if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
  try {
    sentryOrigin = new URL(process.env.NEXT_PUBLIC_SENTRY_DSN).origin;
  } catch {
    // ignore malformed DSN
  }
}

const connectSources = [
  "'self'",
  apiBase,
  "https://velofetch-backend.onrender.com",
  "https://challenges.cloudflare.com",
  posthogHost,
  sentryOrigin,
]
  .filter(Boolean)
  .join(" ");

const cspDirectives = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com https://us-assets.i.posthog.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https: http:",
  "frame-src https://challenges.cloudflare.com",
  `connect-src ${connectSources}`,
  "font-src 'self' data:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: cspDirectives },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
