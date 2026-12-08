"use client";

import React, { useEffect } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface SponsoredSlotProps {
  visible: boolean;
  adsConsent?: boolean;
  slotId?: string;
  caption?: string;
  minHeightClass?: string;
}

export function SponsoredSlot({
  visible,
  adsConsent = true,
  slotId,
  caption = "Reserved 728×90 / 320×50 Display Container • Zero Layout Shift (CLS 0.0)",
  minHeightClass = "min-h-[90px]",
}: SponsoredSlotProps) {
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
  const effectiveSlot = slotId || process.env.NEXT_PUBLIC_ADSENSE_TOP_SLOT;
  const canServeLiveAd = Boolean(visible && adsConsent && clientId && effectiveSlot);

  useEffect(() => {
    if (!canServeLiveAd || !clientId) return;

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]'
    );
    if (!existing) {
      const script = document.createElement("script");
      script.async = true;
      script.crossOrigin = "anonymous";
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(
        clientId
      )}`;
      document.head.appendChild(script);
    }

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore duplicate push during strict-mode remount
    }
  }, [canServeLiveAd, clientId]);

  if (!visible) return null;

  return (
    <div className="max-w-3xl mx-auto">
      <div
        className={`sponsored-slot w-full ${minHeightClass} rounded-2xl flex flex-col items-center justify-center px-4 py-2 text-center overflow-hidden`}
      >
        <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-slate-400">
          Sponsored
        </span>
        {canServeLiveAd ? (
          <ins
            className="adsbygoogle block w-full"
            data-ad-client={clientId}
            data-ad-slot={effectiveSlot}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        ) : (
          <span className="text-xs text-slate-400 mt-0.5">{caption}</span>
        )}
      </div>
    </div>
  );
}
