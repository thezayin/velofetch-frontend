"use client";

import { useEffect } from "react";
import { trackEvent } from "@/data/datasource/telemetry";

export default function GlobalRouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    trackEvent({
      event: "ui_render_crash",
      detail: error.message,
      meta: { digest: error.digest },
    });
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-4 text-center text-zinc-100">
      <h2 className="text-2xl font-bold">Something went wrong</h2>
      <p className="mt-2 max-w-md text-sm text-zinc-400">
        {error.message || "An unexpected interface error occurred."}
      </p>
      <button
        onClick={reset}
        className="mt-6 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-emerald-400"
      >
        Try Again
      </button>
    </div>
  );
}
