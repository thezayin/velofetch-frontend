"use client";

import React from "react";
import Link from "next/link";
import { Mail, Zap } from "lucide-react";

interface NavbarProps {
  onOpenContact: () => void;
}

export function Navbar({ onOpenContact }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/75 bg-white/75 backdrop-blur-2xl">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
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

        <nav className="flex items-center gap-5 sm:gap-7">
          <a
            href="/#features"
            className="hidden md:inline text-xs font-semibold text-[#475569] hover:text-[#0F172A] transition-colors"
          >
            Features
          </a>
          <a
            href="/#platforms"
            className="hidden md:inline text-xs font-semibold text-[#475569] hover:text-[#0F172A] transition-colors"
          >
            Platforms
          </a>
          <a
            href="/#faq"
            className="hidden sm:inline text-xs font-semibold text-[#475569] hover:text-[#0F172A] transition-colors"
          >
            FAQ
          </a>
          <button
            type="button"
            onClick={onOpenContact}
            className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 shadow-sm text-xs font-semibold text-[#0F172A] flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5 text-[#4F46E5]" />
            <span>Contact Us</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
