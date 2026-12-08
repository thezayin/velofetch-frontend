"use client";

import React from "react";
import { X } from "lucide-react";

interface GdprPreferencesModalProps {
  open: boolean;
  analytics: boolean;
  ads: boolean;
  onClose: () => void;
  onToggleAnalytics: () => void;
  onToggleAds: () => void;
  onRejectNonEssential: () => void;
  onSavePreferences: () => void;
}

export function GdprPreferencesModal({
  open,
  analytics,
  ads,
  onClose,
  onToggleAnalytics,
  onToggleAds,
  onRejectNonEssential,
  onSavePreferences,
}: GdprPreferencesModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#0F172A]/45 backdrop-blur-sm"
      />
      <div className="relative z-10 w-full max-w-lg optical-glass rounded-3xl p-6 sm:p-7 animate-spring">
        <div className="flex items-center justify-between gap-4 mb-5">
          <div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#4F46E5]">
              GDPR Compliance
            </span>
            <h2 className="font-display font-bold text-xl text-[#0F172A] mt-0.5">
              Cookie Preferences
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close GDPR modal"
            className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-[#0F172A] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3">
          <div className="p-4 rounded-2xl bg-white/80 border border-slate-200/80 flex items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-[#0F172A]">
                  Essential Cookies
                </span>
                <span className="px-2 py-0.5 rounded bg-[#10B981]/15 text-emerald-700 font-mono text-[10px] font-semibold">
                  ALWAYS ON
                </span>
              </div>
              <p className="text-xs text-[#475569] mt-1">
                Required for core security, rate-limiting, and saving your privacy choices.
              </p>
            </div>
            <div className="w-11 h-6 rounded-full bg-[#10B981]/60 p-0.5 flex items-center justify-end opacity-75 cursor-not-allowed shrink-0">
              <div className="w-5 h-5 rounded-full bg-white shadow" />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/80 border border-slate-200/80 flex items-center justify-between gap-4">
            <div>
              <span className="text-sm font-bold text-[#0F172A]">
                Analytics Cookies
              </span>
              <p className="text-xs text-[#475569] mt-1">
                Helps us monitor extraction speed and fix broken platform parsers.
              </p>
            </div>
            <button
              type="button"
              onClick={onToggleAnalytics}
              aria-pressed={analytics}
              className={`w-11 h-6 rounded-full p-0.5 flex items-center shrink-0 cursor-pointer transition-colors ${
                analytics ? "bg-[#4F46E5]" : "bg-slate-300"
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full bg-white shadow transform transition-transform ${
                  analytics ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-white/80 border border-slate-200/80 flex items-center justify-between gap-4">
            <div>
              <span className="text-sm font-bold text-[#0F172A]">
                Advertising Cookies
              </span>
              <p className="text-xs text-[#475569] mt-1">
                Supports relevant, non-intrusive display ads that keep VeloFetch free.
              </p>
            </div>
            <button
              type="button"
              onClick={onToggleAds}
              aria-pressed={ads}
              className={`w-11 h-6 rounded-full p-0.5 flex items-center shrink-0 cursor-pointer transition-colors ${
                ads ? "bg-[#4F46E5]" : "bg-slate-300"
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full bg-white shadow transform transition-transform ${
                  ads ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onRejectNonEssential}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#0F172A] cursor-pointer"
          >
            Reject Non-Essential
          </button>
          <button
            type="button"
            onClick={onSavePreferences}
            className="btn-kinetic w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-bold text-white cursor-pointer"
          >
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
}
