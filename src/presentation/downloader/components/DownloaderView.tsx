"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clipboard,
  Download,
  ExternalLink,
  History,
  LayoutGrid,
  Link2,
  Loader2,
  Lock,
  Mail,
  Phone,
  Play,
  ShieldCheck,
  Trash2,
  X,
  Zap,
} from "lucide-react";
import { useDownloaderMvi } from "../mvi/useDownloaderMvi";
import { TurnstileWidget } from "@/presentation/shared/TurnstileWidget";
import { ContactModal } from "@/presentation/shared/ContactModal";
import { GdprConsent } from "@/presentation/shared/GdprConsent";
import type { FaqItem } from "@/presentation/shared/seo";

export interface DownloaderViewProps {
  headline?: string;
  subtitle?: string;
  placeholder?: string;
  activePlatform?: string;
  faqs?: FaqItem[];
}

const DEFAULT_FAQS: FaqItem[] = [
  {
    question:
      "How does VeloFetch download TikTok and Instagram Reels without watermarks?",
    answer:
      "Instead of blurring or cropping the video, VeloFetch locates the clean, original MP4 stream stored on the platform's CDN before any bouncing watermark overlay is applied.",
  },
  {
    question: "Can VeloFetch scan an entire webpage with multiple videos?",
    answer:
      "Yes. Pasting a blog post, media gallery, or playlist URL automatically triggers Page Scanner mode, surfacing every detected video with resolution badges and batch selection.",
  },
  {
    question: "Is VeloFetch GDPR compliant and private?",
    answer:
      "Yes. We do not require accounts or store your downloads, and you can customize or reject non-essential analytics and advertising cookies anytime via Cookie Preferences.",
  },
];

const AURORA_THEMES: Record<
  string,
  { name: string; a1: string; a2: string; a3: string; badgeColor: string }
> = {
  generic: {
    name: "Webpage",
    a1: "rgba(6, 182, 212, 0.24)",
    a2: "rgba(79, 70, 229, 0.22)",
    a3: "rgba(139, 92, 246, 0.18)",
    badgeColor: "text-[#4F46E5]",
  },
  tiktok: {
    name: "TikTok",
    a1: "rgba(6, 182, 212, 0.28)",
    a2: "rgba(236, 72, 153, 0.24)",
    a3: "rgba(34, 211, 238, 0.20)",
    badgeColor: "text-cyan-600",
  },
  instagram: {
    name: "Instagram",
    a1: "rgba(225, 48, 108, 0.26)",
    a2: "rgba(245, 158, 11, 0.24)",
    a3: "rgba(168, 85, 247, 0.20)",
    badgeColor: "text-pink-600",
  },
  youtube: {
    name: "YouTube",
    a1: "rgba(239, 68, 68, 0.26)",
    a2: "rgba(244, 63, 94, 0.22)",
    a3: "rgba(251, 146, 60, 0.16)",
    badgeColor: "text-red-600",
  },
  facebook: {
    name: "Facebook",
    a1: "rgba(37, 99, 235, 0.25)",
    a2: "rgba(6, 182, 212, 0.22)",
    a3: "rgba(79, 70, 229, 0.18)",
    badgeColor: "text-blue-600",
  },
  twitter: {
    name: "X (Twitter)",
    a1: "rgba(15, 23, 42, 0.18)",
    a2: "rgba(79, 70, 229, 0.22)",
    a3: "rgba(6, 182, 212, 0.20)",
    badgeColor: "text-[#0F172A]",
  },
};

function detectPlatformFromUrl(url: string, fallback = "generic"): string {
  const lower = (url || "").toLowerCase();
  if (lower.includes("tiktok.com")) return "tiktok";
  if (lower.includes("instagram.com") || lower.includes("instagr.am"))
    return "instagram";
  if (lower.includes("youtube.com") || lower.includes("youtu.be"))
    return "youtube";
  if (lower.includes("facebook.com") || lower.includes("fb.watch"))
    return "facebook";
  if (lower.includes("twitter.com") || lower.includes("x.com"))
    return "twitter";
  return fallback;
}

function formatBytes(bytes?: number | null): string {
  if (!bytes || bytes <= 0) return "";
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  const kb = bytes / 1024;
  return `${Math.round(kb)} KB`;
}

function formatDuration(sec?: number | null): string {
  if (!sec || sec <= 0) return "HD";
  const mins = Math.floor(sec / 60);
  const rem = Math.floor(sec % 60);
  return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

export function DownloaderView({
  headline,
  subtitle,
  placeholder = "Paste TikTok, Instagram, YouTube, or any webpage URL...",
  activePlatform = "generic",
  faqs = DEFAULT_FAQS,
}: DownloaderViewProps) {
  const { state, dispatch } = useDownloaderMvi();
  const [contactOpen, setContactOpen] = useState(false);
  const [gdprModalOpen, setGdprModalOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [scanPulse, setScanPulse] = useState(false);

  const detectedPlatform = useMemo(
    () => detectPlatformFromUrl(state.urlInput, activePlatform),
    [state.urlInput, activePlatform]
  );

  const theme = AURORA_THEMES[detectedPlatform] || AURORA_THEMES.generic;
  const isFocused = state.urlInput.trim().length > 0;
  const isInspecting = state.inspectionStatus === "inspecting";

  useEffect(() => {
    document.documentElement.style.setProperty("--aurora-1", theme.a1);
    document.documentElement.style.setProperty("--aurora-2", theme.a2);
    document.documentElement.style.setProperty("--aurora-3", theme.a3);
  }, [theme]);

  useEffect(() => {
    if (isInspecting) {
      setScanPulse(true);
      const t = setTimeout(() => setScanPulse(false), 950);
      return () => clearTimeout(t);
    }
  }, [isInspecting]);

  const handleInspectSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!state.urlInput.trim()) return;
    dispatch({ type: "SUBMIT_INSPECT" });
  };

  const handlePasteClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text?.trim()) {
        dispatch({ type: "URL_CHANGED", url: text.trim() });
      }
    } catch {
      // Clipboard blocked in non-HTTPS or headless test environment
    }
  };

  const fillDemoUrl = (sampleUrl: string) => {
    dispatch({ type: "URL_CHANGED", url: sampleUrl });
  };

  const isMultiItem =
    state.inspection && state.inspection.items.length > 1;

  return (
    <div className="min-h-screen flex flex-col">
      {/* 1. STICKY FROSTED-GLASS HEADER */}
      <header className="sticky top-0 z-40 border-b border-slate-200/75 bg-white/75 backdrop-blur-2xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2.5 group shrink-0"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0F172A] via-indigo-900 to-[#4F46E5] flex items-center justify-center shadow-md shadow-[#4F46E5]/25 group-hover:scale-105 transition-transform">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-extrabold text-lg tracking-tight text-[#0F172A]">
                Velo<span className="text-[#4F46E5]">Fetch</span>
              </span>
            </Link>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#10B981]/10 border border-[#10B981]/25 text-emerald-700 font-mono text-[10px] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
              Online
            </span>
          </div>

          <nav className="flex items-center gap-4 sm:gap-6">
            <a
              href="#features"
              className="hidden md:inline text-xs font-semibold text-[#475569] hover:text-[#0F172A] transition-colors"
            >
              Features
            </a>
            <a
              href="#platforms"
              className="hidden md:inline text-xs font-semibold text-[#475569] hover:text-[#0F172A] transition-colors"
            >
              Platforms
            </a>
            <a
              href="#faq"
              className="hidden sm:inline text-xs font-semibold text-[#475569] hover:text-[#0F172A] transition-colors"
            >
              FAQ
            </a>
            <Link
              href="/admin"
              className="hidden sm:inline text-xs font-semibold text-[#475569] hover:text-[#0F172A] transition-colors"
            >
              Admin DLQ
            </Link>
            <Link
              href="/contact"
              className="hidden lg:inline text-xs font-semibold text-[#475569] hover:text-[#0F172A] transition-colors"
            >
              Contact / DMCA
            </Link>
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 shadow-sm text-xs font-semibold text-[#0F172A] flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5 text-[#4F46E5]" />
              <span>Contact Us</span>
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1 relative overflow-hidden">
        {/* LIVING AURORA BACKGROUND */}
        <div
          className={`aurora-wrapper pointer-events-none absolute inset-x-0 top-0 h-[620px] flex items-center justify-center overflow-hidden ${
            isFocused ? "aurora-focused" : ""
          }`}
        >
          <div className="aurora-orb orb-1 w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] -translate-x-28 -translate-y-16" />
          <div className="aurora-orb orb-2 w-[360px] h-[360px] sm:w-[480px] sm:h-[480px] translate-x-28 -translate-y-10" />
          <div className="aurora-orb orb-3 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] translate-y-24" />
        </div>

        {/* 2. HERO SECTION */}
        <section className="relative z-10 max-w-4xl mx-auto px-4 pt-12 pb-8 sm:pt-20 sm:pb-12 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-slate-200/80 shadow-sm text-[11px] font-semibold text-[#475569] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
            <span>Watermark-Free HD • 4K UHD • Full Webpage Scanner</span>
          </div>

          {headline ? (
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-[56px] tracking-tight text-[#0F172A] leading-[1.08]">
              {headline}
            </h1>
          ) : (
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-[58px] tracking-tight text-[#0F172A] leading-[1.06]">
              Download Any Video.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0F172A] via-[#4F46E5] to-cyan-600">
                Pure. Instant.
              </span>
            </h1>
          )}

          <p className="text-[#475569] text-sm sm:text-base max-w-xl mx-auto mt-5 leading-relaxed">
            {subtitle ||
              "Paste any TikTok, Instagram Reel, or YouTube link—or drop an entire webpage URL to scan and save every embedded video in original quality."}
          </p>

          {/* Optical-Grade Frosted Glass Universal Input Bar */}
          <form onSubmit={handleInspectSubmit} className="mt-9 max-w-3xl mx-auto">
            <div className="relative optical-glass rounded-2xl p-2 transition-all duration-300 focus-within:ring-2 focus-within:ring-[#4F46E5]/25 focus-within:border-[#4F46E5]/40 overflow-hidden">
              {(isInspecting || scanPulse) && (
                <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
                  <div className="scanning-beam" />
                </div>
              )}

              <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <div className="flex-1 flex items-center min-w-0">
                  <div
                    className={`w-10 h-10 ml-1 rounded-xl bg-slate-100/90 border border-slate-200/80 flex items-center justify-center shrink-0 transition-all duration-300 ${theme.badgeColor}`}
                    title={`Detected: ${theme.name}`}
                  >
                    <Link2 className="w-4 h-4" />
                  </div>

                  <input
                    type="text"
                    value={state.urlInput}
                    onChange={(e) =>
                      dispatch({ type: "URL_CHANGED", url: e.target.value })
                    }
                    placeholder={placeholder}
                    aria-label="Media URL"
                    autoComplete="off"
                    spellCheck={false}
                    className="w-full bg-transparent text-[#0F172A] placeholder-slate-400 text-sm sm:text-[15px] font-medium px-3 py-3 focus:outline-none truncate"
                  />

                  <div className="flex items-center gap-1.5 pr-1 shrink-0">
                    {state.urlInput.length > 0 && (
                      <button
                        type="button"
                        onClick={() => dispatch({ type: "CLEAR" })}
                        aria-label="Clear URL"
                        className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-[#0F172A] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handlePasteClipboard}
                      className="px-3 py-2 rounded-xl bg-slate-100/90 hover:bg-slate-200/80 border border-slate-200/80 text-[#0F172A] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Clipboard className="w-3.5 h-3.5 text-[#4F46E5]" />
                      <span>Paste</span>
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isInspecting || !state.urlInput.trim()}
                  className="btn-kinetic px-6 py-3 rounded-xl text-white font-display font-bold text-sm flex items-center justify-center gap-2 shrink-0 cursor-pointer disabled:opacity-60"
                >
                  {isInspecting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Inspecting...</span>
                    </>
                  ) : (
                    <>
                      <span>Inspect Link</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-3 flex justify-center">
              <TurnstileWidget
                onToken={(token) =>
                  dispatch({ type: "TURNSTILE_VERIFIED", token })
                }
              />
            </div>

            {state.inspectionError && (
              <div
                role="alert"
                className="mt-4 rounded-2xl border border-red-200 bg-red-50/90 px-4 py-3 text-left text-xs sm:text-sm text-red-700 font-medium shadow-sm"
              >
                {state.inspectionError}
              </div>
            )}

            {/* Quick Sample Pills */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() =>
                  fillDemoUrl("https://www.tiktok.com/@tiktok/video/7106594312292453675")
                }
                className="bg-white/75 hover:bg-white backdrop-blur-md border border-slate-200/90 hover:border-cyan-400/70 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#475569] hover:text-[#0F172A] shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span className="w-2 h-2 rounded-full bg-[#06B6D4]" />
                TikTok (No Watermark)
              </button>
              <button
                type="button"
                onClick={() =>
                  fillDemoUrl("https://www.instagram.com/reel/C8x12345678/")
                }
                className="bg-white/75 hover:bg-white backdrop-blur-md border border-slate-200/90 hover:border-pink-400/70 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#475569] hover:text-[#0F172A] shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span className="w-2 h-2 rounded-full bg-[#E1306C]" />
                Instagram Reel
              </button>
              <button
                type="button"
                onClick={() =>
                  fillDemoUrl("https://www.youtube.com/watch?v=jNQXAC9IVRw")
                }
                className="bg-white/75 hover:bg-white backdrop-blur-md border border-slate-200/90 hover:border-red-400/70 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#475569] hover:text-[#0F172A] shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span className="w-2 h-2 rounded-full bg-[#EF4444]" />
                YouTube MP4
              </button>
              <Link
                href="/twitter"
                className="bg-white/75 hover:bg-white backdrop-blur-md border border-slate-200/90 hover:border-[#4F46E5]/60 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#475569] hover:text-[#0F172A] shadow-sm transition-all flex items-center gap-1.5"
              >
                <span className="w-2 h-2 rounded-full bg-[#4F46E5]" />
                X / Twitter
              </Link>
            </div>
          </form>

          {/* Zero-CLS Reserved Sponsored Ad Slot */}
          <div className="mt-8 max-w-3xl mx-auto">
            <div className="sponsored-slot w-full min-h-[90px] rounded-2xl flex flex-col items-center justify-center px-4 py-2 text-center">
              <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-slate-400">
                Sponsored
              </span>
              <span className="text-xs text-slate-400 mt-0.5">
                Reserved 728×90 / 320×50 Display Container • Zero Layout Shift (CLS 0.0)
              </span>
            </div>
          </div>
        </section>

        {/* 3. DYNAMIC INSPECTION RESULT & JOB PROGRESS */}
        {state.inspection && (
          <section className="relative z-10 max-w-5xl mx-auto px-4 pb-12 space-y-6">
            {/* Active Job Progress Banner */}
            {state.activeJob && (
              <div className="optical-glass rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-spring">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-sm text-[#0F172A]">
                      {state.activeJob.status === "completed"
                        ? "Ready to Save"
                        : state.activeJob.status === "failed"
                        ? "Download Failed"
                        : `Processing Media (${state.activeJob.progressPercent}%)...`}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#4F46E5]">
                      {state.activeJob.progressPercent}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden mt-2">
                    <div
                      className="h-full bg-gradient-to-r from-[#0F172A] to-[#4F46E5] rounded-full transition-all duration-300"
                      style={{ width: `${state.activeJob.progressPercent}%` }}
                    />
                  </div>
                  {state.activeJob.errorMessage && (
                    <p className="text-xs text-red-600 mt-1.5">
                      {state.activeJob.errorMessage}
                    </p>
                  )}
                </div>

                {state.activeJob.status === "completed" &&
                  state.activeJob.downloadUrl && (
                    <a
                      href={state.activeJob.downloadUrl}
                      download={state.activeJob.filename || "velofetch-media"}
                      className="btn-kinetic px-5 py-2.5 rounded-xl text-xs font-bold text-white flex items-center gap-2 shrink-0"
                    >
                      <Download className="w-4 h-4" />
                      <span>Save File</span>
                    </a>
                  )}
              </div>
            )}

            {/* Multi-Item Page Scanner Header */}
            {isMultiItem && (
              <div className="optical-glass rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-spring">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-[#10B981]/15 text-emerald-700 font-mono text-[10px] font-bold uppercase">
                      Page Scanner
                    </span>
                    <span className="font-mono text-xs text-[#475569] truncate">
                      {state.inspection.sourceUrl}
                    </span>
                  </div>
                  <h2 className="font-display font-extrabold text-lg sm:text-xl text-[#0F172A] mt-1">
                    {state.inspection.items.length} Videos Detected on Page
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => dispatch({ type: "START_BULK_DOWNLOAD" })}
                  className="btn-kinetic px-4 py-2.5 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>
                    Download Selected ({state.selectedItemIds.size || state.inspection.items.length})
                  </span>
                </button>
              </div>
            )}

            {/* Media Items */}
            <div
              className={
                isMultiItem
                  ? "grid grid-cols-1 md:grid-cols-2 gap-5"
                  : "space-y-5"
              }
            >
              {state.inspection.items.map((item) => {
                const isSelected = state.selectedItemIds.has(item.itemId);
                return (
                  <div
                    key={item.itemId}
                    className={`optical-glass rounded-3xl p-5 sm:p-6 flex flex-col ${
                      isMultiItem ? "" : "md:flex-row"
                    } gap-6 animate-spring ${
                      isSelected ? "ring-2 ring-[#4F46E5]/60" : ""
                    }`}
                  >
                    {/* Thumbnail Poster */}
                    <div
                      className={`relative ${
                        isMultiItem
                          ? "w-full aspect-video"
                          : "w-full md:w-64 aspect-[16/10] md:aspect-[4/3]"
                      } rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/80 shrink-0 shadow-sm`}
                    >
                      {item.thumbnailUrl ? (
                        <img
                          src={item.thumbnailUrl}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-800 flex items-center justify-center text-white/80">
                          <Play className="w-10 h-10" />
                        </div>
                      )}
                      {isMultiItem && (
                        <button
                          type="button"
                          onClick={() =>
                            dispatch({
                              type: "TOGGLE_ITEM_SELECTION",
                              itemId: item.itemId,
                            })
                          }
                          aria-label={`Select ${item.title}`}
                          className="absolute top-2.5 left-2.5 w-7 h-7 rounded-lg bg-white/90 hover:bg-white border border-slate-200 flex items-center justify-center shadow-sm cursor-pointer"
                        >
                          {isSelected ? (
                            <Check className="w-4 h-4 text-[#4F46E5]" />
                          ) : (
                            <span className="w-3.5 h-3.5 rounded border border-slate-400" />
                          )}
                        </button>
                      )}
                      <span className="absolute bottom-2.5 right-2.5 font-mono text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-950/75 text-white backdrop-blur-md">
                        {formatDuration(item.durationSec)}
                      </span>
                    </div>

                    {/* Metadata & Format Rows */}
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200/80 text-xs font-semibold text-[#0F172A] capitalize">
                            {state.inspection?.platform || detectedPlatform}
                          </span>
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#10B981]/10 border border-[#10B981]/25 text-emerald-700 text-[11px] font-bold">
                            <Check className="w-3 h-3" />
                            Clean Stream Ready
                          </span>
                          {item.uploader && (
                            <span className="text-xs text-[#475569] font-mono">
                              {item.uploader}
                            </span>
                          )}
                        </div>
                        <h2 className="font-display font-extrabold text-lg sm:text-xl text-[#0F172A] leading-snug">
                          {item.title}
                        </h2>
                      </div>

                      <div className="mt-5 space-y-2.5">
                        {item.formats.map((fmt) => {
                          const sizeLabel = formatBytes(fmt.filesizeBytes);
                          const isAudio = fmt.kind === "audio";
                          return (
                            <div
                              key={fmt.formatId}
                              className="p-3.5 rounded-2xl bg-white/80 hover:bg-white border border-slate-200/80 flex items-center justify-between gap-3 transition-all"
                            >
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-sm font-bold text-[#0F172A]">
                                    {fmt.qualityLabel}
                                    {sizeLabel ? ` — ${sizeLabel}` : ""}
                                  </span>
                                  <span
                                    className={`px-2 py-0.5 rounded-md font-mono text-[10px] font-semibold uppercase ${
                                      isAudio
                                        ? "bg-[#4F46E5]/10 text-[#4F46E5] border border-[#4F46E5]/20"
                                        : "bg-[#10B981]/15 text-emerald-700 border border-[#10B981]/30"
                                    }`}
                                  >
                                    {fmt.ext.toUpperCase()}
                                  </span>
                                </div>
                                <div className="font-mono text-[11px] text-[#475569] mt-0.5">
                                  {isAudio ? "Audio Track" : "Video Stream"} •{" "}
                                  {fmt.ext.toUpperCase()}
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() =>
                                  dispatch({
                                    type: "START_DOWNLOAD",
                                    itemId: item.itemId,
                                    formatId: fmt.formatId,
                                  })
                                }
                                className="btn-kinetic px-4 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 shrink-0 cursor-pointer"
                              >
                                <Download className="w-3.5 h-3.5" />
                                <span>Download</span>
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* RECENT LOCAL HISTORY (PRESERVED FOR USER CONVENIENCE & E2E) */}
        {state.history.length > 0 && (
          <section className="relative z-10 max-w-5xl mx-auto px-4 pb-12">
            <div className="optical-card rounded-3xl p-5 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <History className="w-4 h-4 text-[#4F46E5]" />
                  <h2 className="font-display font-bold text-base text-[#0F172A]">
                    Recent Downloads (Local Device)
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => dispatch({ type: "CLEAR_HISTORY" })}
                  className="text-xs font-semibold text-[#475569] hover:text-red-600 flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear History</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {state.history.map((entry) => (
                  <div
                    key={entry.id}
                    className="p-3.5 rounded-2xl bg-white/85 border border-slate-200/80 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#0F172A] truncate">
                        {entry.title}
                      </p>
                      <p className="font-mono text-[11px] text-[#475569] mt-0.5">
                        {entry.platform} • {entry.qualityLabel}
                      </p>
                    </div>
                    {entry.downloadUrl && (
                      <a
                        href={entry.downloadUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0F172A]"
                        aria-label="Open download"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 4. BELOW THE FOLD: BENTO FEATURES, PLATFORMS, FAQ */}
        <section className="relative z-10 border-t border-slate-200/80 bg-white/55 backdrop-blur-sm py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-20">
            {/* 4A. 3-Column Bento Feature Cards */}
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
                    Watermark-Free
                  </h3>
                  <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                    Extracts the clean, original MP4 stream directly from platform CDNs before any bouncing logo or watermark overlay is stamped.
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
                    No account required, server-side files purged automatically after TTL, and transparent GDPR cookie controls built in from day one.
                  </p>
                </div>
              </div>
            </div>

            {/* 4B. Supported Platforms Strip */}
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
                      No Watermark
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
                      Up to 4K UHD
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

            {/* 4C. Interactive FAQ Accordion */}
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
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={faq.question}
                      className="optical-card rounded-2xl overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setOpenFaqIndex(isOpen ? null : idx)
                        }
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
      </main>

      {/* 5. DEEP MIDNIGHT ANCHOR FOOTER (#0B0F19) */}
      <footer className="bg-[#0B0F19] text-slate-400 pt-16 pb-10 text-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/[0.08]">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#4F46E5] to-cyan-500 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <span className="font-display font-extrabold text-base text-white">
                  VeloFetch
                </span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                Universal video downloader & webpage media scanner. Clean HD downloads with zero watermarks and transparent privacy controls.
              </p>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-white mb-4">
                Product
              </h3>
              <ul className="space-y-2.5">
                <li>
                  <Link href="/tiktok" className="hover:text-white transition-colors">
                    TikTok Downloader
                  </Link>
                </li>
                <li>
                  <Link href="/instagram" className="hover:text-white transition-colors">
                    Instagram Reels
                  </Link>
                </li>
                <li>
                  <Link href="/youtube" className="hover:text-white transition-colors">
                    YouTube 4K
                  </Link>
                </li>
                <li>
                  <Link href="/facebook" className="hover:text-white transition-colors">
                    Facebook Video
                  </Link>
                </li>
                <li>
                  <Link href="/twitter" className="hover:text-white transition-colors">
                    X / Twitter Video
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-white mb-4">
                Legal & Compliance
              </h3>
              <ul className="space-y-2.5">
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Privacy & GDPR Request
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    DMCA Takedown
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setGdprModalOpen(true)}
                    className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Cookie Preferences</span>
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-white mb-4">
                Contact & Company
              </h3>
              <div className="space-y-2 text-slate-300">
                <a
                  href="tel:+442079460958"
                  className="flex items-center gap-2 hover:text-emerald-400 transition-colors font-mono"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>+44 20 7946 0958</span>
                </a>
                <a
                  href="mailto:support@velofetch.app"
                  className="flex items-center gap-2 hover:text-cyan-400 transition-colors font-mono"
                >
                  <Mail className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>support@velofetch.app</span>
                </a>
                <p className="text-slate-400 pt-0.5">London, United Kingdom</p>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="btn-kinetic w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-bold text-white inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
            <p>© 2026 VeloFetch. All rights reserved.</p>
            <p>Luminous Pearl & Kinetic Glass Edition • London, UK</p>
          </div>
        </div>
      </footer>

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />
      <GdprConsent
        modalOpen={gdprModalOpen}
        onOpenModal={() => setGdprModalOpen(true)}
        onCloseModal={() => setGdprModalOpen(false)}
      />
    </div>
  );
}
