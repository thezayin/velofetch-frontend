"use client";

import * as Sentry from "@sentry/nextjs";
import posthog from "posthog-js";

export interface TelemetryEvent {
  event: string;
  requestId?: string;
  platform?: string;
  status?: number;
  detail?: string;
  meta?: Record<string, unknown>;
}

let initialized = false;

export function initObservability(): void {
  if (initialized || typeof window === "undefined") return;
  initialized = true;

  const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY || "";
  const posthogHost =
    process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";

  if (posthogKey) {
    posthog.init(posthogKey, {
      api_host: posthogHost,
      capture_pageview: true,
      capture_pageleave: true,
      persistence: "memory", // cookieless by default
    });
  }

  const sentryDsn = process.env.NEXT_PUBLIC_SENTRY_DSN || "";
  if (sentryDsn && !Sentry.getClient()) {
    Sentry.init({
      dsn: sentryDsn,
      environment: process.env.NODE_ENV,
      tracesSampleRate: 0.2,
    });
  }
}

export function createRequestId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `vf-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function trackEvent(payload: TelemetryEvent): void {
  const record = {
    ts: new Date().toISOString(),
    route: typeof window !== "undefined" ? window.location.pathname : "/",
    ...payload,
  };

  if (process.env.NODE_ENV !== "production") {
    console.info("[velofetch:telemetry]", record);
  }

  if (typeof window !== "undefined") {
    if (process.env.NEXT_PUBLIC_POSTHOG_KEY) {
      posthog.capture(payload.event, record);
    }

    if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
      if (
        payload.event === "ui_render_crash" ||
        payload.status === 0 ||
        (typeof payload.status === "number" && payload.status >= 500)
      ) {
        Sentry.captureMessage(
          `[${payload.event}] ${payload.detail || "System error"}`,
          {
            level: "error",
            tags: {
              requestId: payload.requestId || "none",
              platform: payload.platform || "unknown",
            },
            extra: record,
          }
        );
      } else {
        Sentry.addBreadcrumb({
          category: "velofetch",
          message: payload.event,
          data: record,
          level: "info",
        });
      }
    }
  }
}
