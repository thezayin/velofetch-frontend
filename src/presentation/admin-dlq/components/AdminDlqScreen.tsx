"use client";

import React from "react";
import { RefreshCw, Trash2 } from "lucide-react";
import { AppShell } from "@/presentation/shared/components/AppShell";
import { useAdminDlqMvi } from "../mvi/useAdminDlqMvi";

export function AdminDlqScreen() {
  const { state, dispatch } = useAdminDlqMvi();

  const handleLoad = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({ type: "LOAD_DLQ" });
  };

  return (
    <AppShell>
      <section className="max-w-5xl mx-auto px-4 py-14 sm:py-20 space-y-6">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#4F46E5]">
            Operations Console
          </span>
          <h1 className="font-display font-extrabold text-3xl text-[#0F172A] mt-1">
            Dead-Letter Queue (DLQ)
          </h1>
          <p className="text-sm text-[#475569] mt-1">
            Inspect, requeue, or purge failed media extraction jobs.
          </p>
        </div>

        <form
          onSubmit={handleLoad}
          className="optical-glass rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
        >
          <input
            type="password"
            value={state.adminKey}
            onChange={(e) =>
              dispatch({
                type: "ADMIN_KEY_CHANGED",
                adminKey: e.target.value,
              })
            }
            placeholder="Enter X-Admin-Key..."
            aria-label="Admin Key"
            className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/90 border border-slate-200 text-sm text-[#0F172A] focus:outline-none focus:border-[#4F46E5]"
          />
          <button
            type="submit"
            disabled={state.loading}
            className="btn-kinetic px-5 py-2.5 rounded-xl text-xs font-bold text-white cursor-pointer"
          >
            {state.loading ? "Loading..." : "Load Queue"}
          </button>
          {state.snapshot && (
            <button
              type="button"
              onClick={() => dispatch({ type: "PURGE_DLQ" })}
              className="px-4 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-xs font-bold text-red-700 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Purge All</span>
            </button>
          )}
        </form>

        {state.error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm text-red-700 font-medium">
            {state.error}
          </div>
        )}

        {state.notice && (
          <div className="rounded-2xl border border-[#10B981]/30 bg-[#10B981]/10 px-4 py-3 text-xs sm:text-sm text-emerald-800 font-medium">
            {state.notice}
          </div>
        )}

        {state.snapshot && (
          <div className="optical-card rounded-3xl p-5 sm:p-6 space-y-4">
            <h2 className="font-display font-bold text-base text-[#0F172A]">
              Failed Jobs ({state.snapshot.totalCount})
            </h2>

            {state.snapshot.items.length === 0 ? (
              <p className="text-sm text-[#475569] py-6 text-center">
                Dead-letter queue is empty.
              </p>
            ) : (
              <div className="space-y-3">
                {state.snapshot.items.map((job) => (
                  <div
                    key={job.jobId}
                    className="p-4 rounded-2xl bg-white/85 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#0F172A]">
                        <span>{job.jobId}</span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-[10px]">
                          Replays: {job.replayCount}
                        </span>
                      </div>
                      <p className="font-mono text-xs text-[#475569] truncate mt-1">
                        {job.sourceUrl ||
                          (job.sourceUrls
                            ? `${job.sourceUrls.length} batch URLs`
                            : "Unknown source")}
                      </p>
                      {job.errorMessage && (
                        <p className="text-xs text-red-600 mt-1">
                          {job.errorMessage}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        dispatch({ type: "REPLAY_JOB", jobId: job.jobId })
                      }
                      className="btn-kinetic px-4 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Replay</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </AppShell>
  );
}
