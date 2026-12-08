"use client";

import React from "react";
import { Check, Play } from "lucide-react";
import type { MediaItem } from "@/domain/entities/media";
import { FormatRow } from "./FormatRow";

interface SingleResultCardProps {
  item: MediaItem;
  selectedFormatId: string;
  onSelectFormat: (formatId: string) => void;
  onDownloadFormat: (formatId: string) => void;
}

function formatDuration(sec: number | null): string {
  if (!sec || sec <= 0) return "HD";
  const mins = Math.floor(sec / 60);
  const rem = Math.floor(sec % 60);
  return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

export function SingleResultCard({
  item,
  selectedFormatId,
  onSelectFormat,
  onDownloadFormat,
}: SingleResultCardProps) {
  const hasWatermarkFree = item.formats.some((f) => f.isWatermarkFree);

  return (
    <div className="optical-glass rounded-3xl p-5 sm:p-6 flex flex-col md:flex-row gap-6 animate-spring">
      <div className="relative w-full md:w-60 aspect-[16/10] md:aspect-[4/5] rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/80 shrink-0 shadow-sm">
        {item.thumbnailUrl ? (
          <img
            src={item.thumbnailUrl}
            alt={item.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-800" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-white/25 backdrop-blur-md border border-white/40 flex items-center justify-center text-white shadow-lg">
            <Play className="w-5 h-5 ml-0.5 fill-current" />
          </div>
        </div>
        <span className="absolute bottom-2.5 right-2.5 font-mono text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-950/75 text-white backdrop-blur-md">
          {formatDuration(item.durationSeconds)}
        </span>
      </div>

      <div className="flex-1 flex flex-col justify-between min-w-0">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200/80 text-xs font-semibold text-[#0F172A] capitalize">
              {item.platform}
            </span>
            {hasWatermarkFree && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#10B981]/10 border border-[#10B981]/25 text-emerald-700 text-[11px] font-bold">
                <Check className="w-3 h-3" />
                <span>Original Stream Verified</span>
              </span>
            )}
            {item.author && (
              <span className="text-xs text-[#475569] font-mono">
                {item.author}
              </span>
            )}
          </div>
          <h2 className="font-display font-extrabold text-lg sm:text-xl text-[#0F172A] leading-snug">
            {item.title}
          </h2>
        </div>

        <div className="mt-5 space-y-2.5">
          {item.formats.map((fmt) => (
            <FormatRow
              key={fmt.formatId}
              format={fmt}
              selected={selectedFormatId === fmt.formatId}
              onSelect={() => onSelectFormat(fmt.formatId)}
              onDownload={() => onDownloadFormat(fmt.formatId)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
