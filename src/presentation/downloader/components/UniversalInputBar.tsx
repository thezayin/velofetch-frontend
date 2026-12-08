"use client";

import React from "react";
import { ArrowRight, Clipboard, Link2, Loader2, X } from "lucide-react";
import type { Platform } from "@/domain/entities/media";

const BADGE_STYLES: Record<Platform, { color: string; label: string }> = {
  generic: { color: "text-[#4F46E5]", label: "Webpage" },
  tiktok: { color: "text-cyan-600", label: "TikTok" },
  instagram: { color: "text-pink-600", label: "Instagram" },
  youtube: { color: "text-red-600", label: "YouTube" },
  facebook: { color: "text-blue-600", label: "Facebook" },
  twitter: { color: "text-[#0F172A]", label: "X / Twitter" },
};

interface UniversalInputBarProps {
  url: string;
  platform: Platform;
  placeholder: string;
  inspecting: boolean;
  scanBeamActive: boolean;
  onUrlChange: (url: string) => void;
  onClear: () => void;
  onPaste: () => void;
  onSubmit: () => void;
}

export function UniversalInputBar({
  url,
  platform,
  placeholder,
  inspecting,
  scanBeamActive,
  onUrlChange,
  onClear,
  onPaste,
  onSubmit,
}: UniversalInputBarProps) {
  const badge = BADGE_STYLES[platform] || BADGE_STYLES.generic;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleFormSubmit} className="mt-9 max-w-3xl mx-auto">
      <div className="relative optical-glass rounded-2xl p-2 transition-all duration-300 focus-within:ring-2 focus-within:ring-[#4F46E5]/25 focus-within:border-[#4F46E5]/40 overflow-hidden">
        {(inspecting || scanBeamActive) && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
            <div className="scanning-beam" />
          </div>
        )}

        <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <div className="flex-1 flex items-center min-w-0">
            <div
              className={`w-10 h-10 ml-1 rounded-xl bg-slate-100/90 border border-slate-200/80 flex items-center justify-center shrink-0 transition-all duration-300 ${badge.color}`}
              title={`Auto-detected: ${badge.label}`}
            >
              <Link2 className="w-4 h-4" />
            </div>

            <input
              type="text"
              value={url}
              onChange={(e) => onUrlChange(e.target.value)}
              placeholder={placeholder}
              aria-label="Video or webpage URL"
              autoComplete="off"
              spellCheck={false}
              className="w-full bg-transparent text-[#0F172A] placeholder-slate-400 text-sm sm:text-[15px] font-medium px-3 py-3 focus:outline-none truncate"
            />

            <div className="flex items-center gap-1.5 pr-1 shrink-0">
              {url.length > 0 && (
                <button
                  type="button"
                  onClick={onClear}
                  aria-label="Clear URL"
                  className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-[#0F172A] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={onPaste}
                className="px-3 py-2 rounded-xl bg-slate-100/90 hover:bg-slate-200/80 border border-slate-200/80 text-[#0F172A] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Clipboard className="w-3.5 h-3.5 text-[#4F46E5]" />
                <span>Paste</span>
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={inspecting || !url.trim()}
            className="btn-kinetic px-6 py-3 rounded-xl text-white font-display font-bold text-sm flex items-center justify-center gap-2 shrink-0 cursor-pointer disabled:opacity-60"
          >
            {inspecting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Scanning...</span>
              </>
            ) : (
              <>
                <span>Fetch Video</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
