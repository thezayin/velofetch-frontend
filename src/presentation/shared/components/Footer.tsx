"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Mail, Phone, ShieldCheck, Zap } from "lucide-react";

interface FooterProps {
  onOpenContact: () => void;
  onOpenGdpr: () => void;
}

export function Footer({ onOpenContact, onOpenGdpr }: FooterProps) {
  return (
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
              Public video archiver & webpage media scanner. Save authorized HD streams in original quality with transparent privacy controls.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="w-9 h-9 rounded-lg bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.08] flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.08] flex items-center justify-center text-slate-300 hover:text-pink-300 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://github.com/thezayin"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-lg bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.08] flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-lg bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.08] flex items-center justify-center text-slate-300 hover:text-red-400 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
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
                  YouTube Inspector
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
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy & GDPR
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/dmca" className="hover:text-white transition-colors">
                  DMCA
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenGdpr}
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
                onClick={onOpenContact}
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
  );
}
