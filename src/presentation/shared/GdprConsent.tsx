"use client";

import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

const GDPR_KEY = "velofetch_gdpr_consent_v2";

interface GdprConsentProps {
  modalOpen: boolean;
  onOpenModal: () => void;
  onCloseModal: () => void;
}

export function GdprConsent({
  modalOpen,
  onOpenModal,
  onCloseModal,
}: GdprConsentProps) {
  const [bannerVisible, setBannerVisible] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [ads, setAds] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(GDPR_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setAnalytics(Boolean(parsed.analytics));
        setAds(Boolean(parsed.ads));
      } else {
        setBannerVisible(true);
      }
    } catch {
      setBannerVisible(true);
    }
  }, []);

  const saveConsent = (nextAnalytics: boolean, nextAds: boolean) => {
    setAnalytics(nextAnalytics);
    setAds(nextAds);
    try {
      localStorage.setItem(
        GDPR_KEY,
        JSON.stringify({
          essential: true,
          analytics: nextAnalytics,
          ads: nextAds,
          updatedAt: Date.now(),
        })
      );
    } catch {}
    setBannerVisible(false);
    onCloseModal();
  };

  return (
    <>
      {bannerVisible && (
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
                onClick={onOpenModal}
                className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-[#0F172A] transition-colors cursor-pointer"
              >
                Customize
              </button>
              <button
                type="button"
                onClick={() => saveConsent(false, false)}
                className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-[#0F172A] transition-colors cursor-pointer"
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                onClick={() => saveConsent(true, true)}
                className="btn-kinetic px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={onCloseModal}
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
                onClick={onCloseModal}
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
                  onClick={() => setAnalytics((v) => !v)}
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
                  onClick={() => setAds((v) => !v)}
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
                onClick={() => saveConsent(false, false)}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#0F172A] cursor-pointer"
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                onClick={() => saveConsent(analytics, ads)}
                className="btn-kinetic w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-bold text-white cursor-pointer"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
