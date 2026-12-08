"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, LayoutGrid, Lock, ShieldCheck } from "lucide-react";
import type { FaqItem } from "@/presentation/shared/seo/seo";

interface LandingSectionsProps {
  faqs: FaqItem[];
}

export function LandingSections({ faqs }: LandingSectionsProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative z-10 border-t border-slate-200/80 bg-white/55 backdrop-blur-sm py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-20">
        {/* 3-Column Bento Feature Cards */}
        <div id="features">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#4F46E5]">
              Engineered for Craft
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F172A] mt-2 tracking-tight">
              Everything a modern downloader should be
            </h2>
            <p className="text-[#475569] text-sm mt-2 leading-relaxed">
              No pop-up traps, no bloated installers, and no compressed re-encodes—just clean media delivered directly to your device.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="optical-card rounded-3xl p-6 sm:p-7">
              <div className="w-11 h-11 rounded-2xl bg-[#10B981]/10 border border-[#10B981]/20 text-emerald-600 flex items-center justify-center mb-5">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-[#0F172A]">
                Original Stream Quality
              </h3>
              <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                Fetches the clean, publicly accessible MP4 web stream directly from the CDN without re-encoding or adding third-party overlays.
              </p>
            </div>

            <div className="optical-card rounded-3xl p-6 sm:p-7">
              <div className="w-11 h-11 rounded-2xl bg-[#4F46E5]/10 border border-[#4F46E5]/20 text-[#4F46E5] flex items-center justify-center mb-5">
                <LayoutGrid className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-[#0F172A]">
                Full Webpage Scanner
              </h3>
              <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                Paste a blog post, gallery, or multi-video page URL to automatically detect every embedded MP4 and HLS stream for batch download.
              </p>
            </div>

            <div className="optical-card rounded-3xl p-6 sm:p-7">
              <div className="w-11 h-11 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-700 flex items-center justify-center mb-5">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-[#0F172A]">
                Zero-Log Privacy
              </h3>
              <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                No account required, no stored download history, and transparent GDPR cookie controls built in from day one.
              </p>
            </div>
          </div>
        </div>

        {/* Supported Platforms Strip (8 Platforms) */}
        <div id="platforms">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#4F46E5]">
                Universal Compatibility
              </span>
              <h2 className="font-display font-extrabold text-2xl text-[#0F172A] mt-1">
                Supported Platforms
              </h2>
            </div>
            <p className="text-xs text-[#475569]">
              Works seamlessly on iOS, Android, macOS, and Windows.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <Link
              href="/tiktok"
              className="optical-card rounded-2xl p-4 text-left flex items-center justify-between group"
            >
              <div>
                <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#4F46E5] transition-colors">
                  TikTok
                </div>
                <div className="font-mono text-[11px] text-slate-400">
                  Clean Public MP4
                </div>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-[#06B6D4]" />
            </Link>

            <Link
              href="/instagram"
              className="optical-card rounded-2xl p-4 text-left flex items-center justify-between group"
            >
              <div>
                <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#4F46E5] transition-colors">
                  Instagram
                </div>
                <div className="font-mono text-[11px] text-slate-400">
                  Reels & Posts
                </div>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-[#E1306C]" />
            </Link>

            <Link
              href="/youtube"
              className="optical-card rounded-2xl p-4 text-left flex items-center justify-between group"
            >
              <div>
                <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#4F46E5] transition-colors">
                  YouTube
                </div>
                <div className="font-mono text-[11px] text-slate-400">
                  Public Metadata & MP4
                </div>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
            </Link>

            <Link
              href="/twitter"
              className="optical-card rounded-2xl p-4 text-left flex items-center justify-between group"
            >
              <div>
                <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#4F46E5] transition-colors">
                  X (Twitter)
                </div>
                <div className="font-mono text-[11px] text-slate-400">
                  HD Clips & GIFs
                </div>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-[#0F172A]" />
            </Link>

            <Link
              href="/facebook"
              className="optical-card rounded-2xl p-4 text-left flex items-center justify-between group"
            >
              <div>
                <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#4F46E5] transition-colors">
                  Facebook
                </div>
                <div className="font-mono text-[11px] text-slate-400">
                  Watch & Reels
                </div>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
            </Link>

            <div className="optical-card rounded-2xl p-4 flex items-center justify-between">
              <div>
                <div className="text-sm font-bold text-[#0F172A]">Vimeo</div>
                <div className="font-mono text-[11px] text-slate-400">
                  Original MP4
                </div>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
            </div>

            <div className="optical-card rounded-2xl p-4 flex items-center justify-between">
              <div>
                <div className="text-sm font-bold text-[#0F172A]">Reddit</div>
                <div className="font-mono text-[11px] text-slate-400">
                  Video + Audio
                </div>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
            </div>

            <Link
              href="/"
              className="optical-card rounded-2xl p-4 text-left flex items-center justify-between group"
            >
              <div>
                <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#4F46E5] transition-colors">
                  Any Webpage
                </div>
                <div className="font-mono text-[11px] text-slate-400">
                  Multi-Video Scan
                </div>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
            </Link>
          </div>
        </div>

        {/* Interactive FAQ Accordion */}
        <div id="faq" className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#4F46E5]">
              Questions & Answers
            </span>
            <h2 className="font-display font-extrabold text-2xl text-[#0F172A] mt-1">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="optical-card rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 text-sm sm:text-[15px] font-bold text-[#0F172A] hover:text-[#4F46E5] transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div className={`faq-grid ${isOpen ? "open" : ""}`}>
                    <div className="faq-inner">
                      <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-[#475569] leading-relaxed border-t border-slate-100">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
