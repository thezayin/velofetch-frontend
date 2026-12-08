"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { AppShell } from "@/presentation/shared/components/AppShell";

export interface LegalSection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalDocumentShellProps {
  eyebrow: string;
  title: string;
  lastUpdated: string;
  summary: string;
  sections: LegalSection[];
}

export function LegalDocumentShell({
  eyebrow,
  title,
  lastUpdated,
  summary,
  sections,
}: LegalDocumentShellProps) {
  return (
    <AppShell>
      <section className="max-w-3xl mx-auto px-4 py-14 sm:py-20">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-[#4F46E5] transition-colors mb-5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to VeloFetch</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#4F46E5]">
              {eyebrow}
            </span>
            <span className="text-slate-300">•</span>
            <span className="font-mono text-[11px] text-[#64748B]">
              Updated {lastUpdated}
            </span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A] mt-2">
            {title}
          </h1>
          <p className="text-sm text-[#475569] leading-relaxed mt-3">
            {summary}
          </p>
        </div>

        <div className="optical-glass rounded-3xl p-6 sm:p-9 space-y-8">
          {sections.map((section) => (
            <div
              key={section.title}
              className="space-y-3 pb-7 border-b border-slate-200/70 last:border-b-0 last:pb-0"
            >
              <h2 className="font-display font-bold text-lg text-[#0F172A]">
                {section.title}
              </h2>
              {section.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm text-[#475569] leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2 pt-1">
                  {section.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#475569] leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4F46E5] mt-2 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/80 border border-slate-200/70 rounded-2xl p-4">
            <div className="flex items-center gap-2.5 text-xs text-[#475569]">
              <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0" />
              <span>
                Questions about compliance, data rights, or copyright?
              </span>
            </div>
            <Link
              href="/contact"
              className="text-xs font-bold text-[#4F46E5] hover:underline shrink-0"
            >
              Contact Compliance Desk →
            </Link>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
