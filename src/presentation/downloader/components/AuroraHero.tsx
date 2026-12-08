"use client";

import React, { useEffect } from "react";
import type { Platform } from "@/domain/entities/media";

const AURORA_THEMES: Record<Platform, { a1: string; a2: string; a3: string }> = {
  generic: {
    a1: "rgba(6, 182, 212, 0.24)",
    a2: "rgba(79, 70, 229, 0.22)",
    a3: "rgba(139, 92, 246, 0.18)",
  },
  tiktok: {
    a1: "rgba(6, 182, 212, 0.28)",
    a2: "rgba(236, 72, 153, 0.24)",
    a3: "rgba(34, 211, 238, 0.20)",
  },
  instagram: {
    a1: "rgba(225, 48, 108, 0.26)",
    a2: "rgba(245, 158, 11, 0.24)",
    a3: "rgba(168, 85, 247, 0.20)",
  },
  youtube: {
    a1: "rgba(239, 68, 68, 0.26)",
    a2: "rgba(244, 63, 94, 0.22)",
    a3: "rgba(251, 146, 60, 0.16)",
  },
  facebook: {
    a1: "rgba(37, 99, 235, 0.25)",
    a2: "rgba(6, 182, 212, 0.22)",
    a3: "rgba(79, 70, 229, 0.18)",
  },
  twitter: {
    a1: "rgba(15, 23, 42, 0.18)",
    a2: "rgba(79, 70, 229, 0.22)",
    a3: "rgba(6, 182, 212, 0.20)",
  },
};

interface AuroraHeroProps {
  platform: Platform;
  focused: boolean;
  headline?: string;
  subtitle: string;
  children: React.ReactNode;
}

export function AuroraHero({
  platform,
  focused,
  headline,
  subtitle,
  children,
}: AuroraHeroProps) {
  useEffect(() => {
    const theme = AURORA_THEMES[platform] || AURORA_THEMES.generic;
    document.documentElement.style.setProperty("--aurora-1", theme.a1);
    document.documentElement.style.setProperty("--aurora-2", theme.a2);
    document.documentElement.style.setProperty("--aurora-3", theme.a3);
  }, [platform]);

  return (
    <>
      <div
        className={`aurora-wrapper pointer-events-none absolute inset-x-0 top-0 h-[620px] flex items-center justify-center overflow-hidden ${
          focused ? "aurora-focused" : ""
        }`}
      >
        <div className="aurora-orb orb-1 w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] -translate-x-28 -translate-y-16" />
        <div className="aurora-orb orb-2 w-[360px] h-[360px] sm:w-[480px] sm:h-[480px] translate-x-28 -translate-y-10" />
        <div className="aurora-orb orb-3 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] translate-y-24" />
      </div>

      <section className="relative z-10 max-w-4xl mx-auto px-4 pt-12 pb-8 sm:pt-20 sm:pb-12 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-slate-200/80 shadow-sm text-[11px] font-semibold text-[#475569] mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
          <span>Original HD Quality • Public Streams • Webpage Scanner</span>
        </div>

        {headline ? (
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-[56px] tracking-tight text-[#0F172A] leading-[1.08]">
            {headline}
          </h1>
        ) : (
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-[58px] tracking-tight text-[#0F172A] leading-[1.06]">
            Save Public Videos.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0F172A] via-[#4F46E5] to-cyan-600">
              Pure. Instant.
            </span>
          </h1>
        )}

        <p className="text-[#475569] text-sm sm:text-base max-w-xl mx-auto mt-5 leading-relaxed">
          {subtitle}
        </p>

        {children}
      </section>
    </>
  );
}
