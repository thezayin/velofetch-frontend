"use client";

import React from "react";

interface GdprBannerProps {
  visible: boolean;
  onCustomize: () => void;
  onRejectNonEssential: () => void;
  onAcceptAll: () => void;
}

export function GdprBanner({
  visible,
  onCustomize,
  onRejectNonEssential,
  onAcceptAll,
}: GdprBannerProps) {
  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-40 max-w-4xl mx-auto optical-glass rounded-2xl p-4 sm:p-5 animate-spring">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#10B981]" />
            <h3 className="font-display font-bold text-sm text-[#0F172A]">
              Your Privacy & GDPR Cookie Settings
            </h3>
          </div>
          <p className="text-xs text-[#475569] leading-relaxed max-w-2xl">
            We use essential cookies to keep VeloFetch fast and secure, plus optional analytics and advertising cookies to keep this tool 100% free.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onCustomize}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-[#0F172A] transition-colors cursor-pointer"
          >
            Customize
          </button>
          <button
            type="button"
            onClick={onRejectNonEssential}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-[#0F172A] transition-colors cursor-pointer"
          >
            Reject Non-Essential
          </button>
          <button
            type="button"
            onClick={onAcceptAll}
            className="btn-kinetic px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
