"use client";

import React from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#F5F7FB] text-[#0F172A]">
      <div className="optical-glass rounded-3xl p-8 max-w-md text-center space-y-4">
        <h2 className="font-display font-extrabold text-xl">
          Something went wrong
        </h2>
        <p className="text-sm text-[#475569]">
          {error.message || "An unexpected error occurred while rendering this page."}
        </p>
        <button
          type="button"
          onClick={reset}
          className="btn-kinetic px-5 py-2.5 rounded-xl text-xs font-bold text-white cursor-pointer"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
