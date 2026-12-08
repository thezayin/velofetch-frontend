"use client";

import React from "react";

interface PlatformDemoPillsProps {
  onSelectUrl: (sampleUrl: string) => void;
}

const SAMPLE_LINKS = [
  {
    label: "TikTok (No Watermark)",
    dotClass: "bg-[#06B6D4]",
    hoverBorder: "hover:border-cyan-400/70",
    url: "https://www.tiktok.com/@tiktok/video/7106594312292453675",
  },
  {
    label: "Instagram Reel",
    dotClass: "bg-[#E1306C]",
    hoverBorder: "hover:border-pink-400/70",
    url: "https://www.instagram.com/reel/C8x12345678/",
  },
  {
    label: "YouTube 4K",
    dotClass: "bg-[#EF4444]",
    hoverBorder: "hover:border-red-400/70",
    url: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
  },
  {
    label: "X / Twitter Clip",
    dotClass: "bg-[#4F46E5]",
    hoverBorder: "hover:border-[#4F46E5]/60",
    url: "https://x.com/SpaceX/status/1845464219112583576",
  },
];

export function PlatformDemoPills({ onSelectUrl }: PlatformDemoPillsProps) {
  return (
    <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
      {SAMPLE_LINKS.map((pill) => (
        <button
          key={pill.label}
          type="button"
          onClick={() => onSelectUrl(pill.url)}
          className={`bg-white/75 hover:bg-white backdrop-blur-md border border-slate-200/90 ${pill.hoverBorder} px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#475569] hover:text-[#0F172A] shadow-sm transition-all flex items-center gap-1.5 cursor-pointer`}
        >
          <span className={`w-2 h-2 rounded-full ${pill.dotClass}`} />
          <span>{pill.label}</span>
        </button>
      ))}
    </div>
  );
}
