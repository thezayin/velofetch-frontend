import posthog from "posthog-js";
import type { GdprPreferences } from "@/domain/entities/consent";

export interface TelemetryEvent {
  name: string;
  attributes?: Record<string, string | number | boolean>;
}

export class TelemetryTracker {
  private initialized = false;
  private analyticsAllowed = false;

  applyConsent(prefs: GdprPreferences | null): void {
    if (typeof window === "undefined") return;
    const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
    const host =
      process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://eu.i.posthog.com";

    this.analyticsAllowed = Boolean(prefs?.analytics);

    if (!key) return;

    if (this.analyticsAllowed) {
      if (!this.initialized) {
        posthog.init(key, {
          api_host: host,
          capture_pageview: true,
          persistence: "localStorage",
        });
        this.initialized = true;
      } else {
        posthog.opt_in_capturing();
      }
    } else if (this.initialized) {
      posthog.opt_out_capturing();
    }
  }

  track(event: TelemetryEvent): void {
    if (!this.analyticsAllowed || !this.initialized) return;
    posthog.capture(event.name, event.attributes);
  }
}
