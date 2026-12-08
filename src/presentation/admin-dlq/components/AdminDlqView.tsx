"use client";

import Link from "next/link";
import { useAdminDlqMvi } from "../mvi/useAdminDlqMvi";

export function AdminDlqView() {
  const { state, dispatch } = useAdminDlqMvi();

  return (
    <div className="min-h-screen bg-zinc-950 px-4 py-10 text-zinc-100">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-sm text-emerald-400 hover:underline">
          ← Back to Downloader
        </Link>
        <h1 className="mt-2 text-2xl font-bold">Dead-Letter Queue (Admin)</h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            dispatch({ type: "LOAD_DLQ" });
          }}
          className="mt-6 flex flex-col gap-3 rounded-2xl border border-zinc-800 bg-zinc-900 p-4 sm:flex-row"
        >
          <input
            type="password"
            required
            value={state.adminKeyInput}
            onChange={(e) =>
              dispatch({ type: "KEY_INPUT_CHANGED", value: e.target.value })
            }
            placeholder="Enter X-Admin-Key"
            className="flex-1 rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm"
          />
          <button
            type="submit"
            disabled={state.loading}
            className="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-emerald-400"
          >
            {state.loading ? "Loading..." : "Load DLQ"}
          </button>
        </form>

        {state.error && (
          <div className="mt-4 rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-sm text-red-200">
            {state.error}
          </div>
        )}

        {state.notice && (
          <div className="mt-4 rounded-xl border border-emerald-500/40 bg-emerald-950/30 px-4 py-3 text-sm text-emerald-200">
            {state.notice}
          </div>
        )}

        {state.snapshot && (
          <div className="mt-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-800 bg-zinc-900 p-4">
              <p className="text-sm text-zinc-300">
                Total failed jobs in DLQ:{" "}
                <span className="font-bold text-zinc-100">
                  {state.snapshot.totalCount}
                </span>
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() =>
                    dispatch({
                      type: "LOAD_DLQ",
                      overrideKey: state.activeKey,
                    })
                  }
                  className="rounded-xl border border-zinc-700 px-3 py-1.5 text-xs hover:bg-zinc-800"
                >
                  Refresh
                </button>
                <button
                  onClick={() => dispatch({ type: "REPLAY_ALL" })}
                  disabled={state.snapshot.totalCount === 0}
                  className="rounded-xl bg-emerald-500/20 px-3 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/30 disabled:opacity-40"
                >
                  Replay All
                </button>
                <button
                  onClick={() => dispatch({ type: "PURGE_ALL" })}
                  disabled={state.snapshot.totalCount === 0}
                  className="rounded-xl bg-red-500/20 px-3 py-1.5 text-xs font-semibold text-red-300 hover:bg-red-500/30 disabled:opacity-40"
                >
                  Purge DLQ
                </button>
              </div>
            </div>

            {state.snapshot.items.length === 0 ? (
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 text-center text-sm text-zinc-400">
                No failed jobs in the dead-letter queue.
              </div>
            ) : (
              <div className="space-y-3">
                {state.snapshot.items.map((item) => (
                  <div
                    key={item.jobId}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-zinc-800 bg-zinc-900 p-4 sm:flex-row sm:items-center"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-emerald-300">
                          {item.jobId}
                        </span>
                        <span className="rounded bg-zinc-800 px-2 py-0.5 text-[11px] text-zinc-400">
                          {item.jobType} • replays: {item.replayCount}
                        </span>
                      </div>
                      <p className="break-all text-xs text-zinc-300">
                        {item.sourceUrl ||
                          (item.sourceUrls
                            ? `${item.sourceUrls.length} batch URLs`
                            : "Unknown source")}
                      </p>
                      {item.errorMessage && (
                        <p className="text-xs text-red-300">
                          {item.errorMessage}
                        </p>
                      )}
                    </div>

                    <button
                      onClick={() =>
                        dispatch({ type: "REPLAY_ONE", jobId: item.jobId })
                      }
                      className="self-start rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-emerald-400 sm:self-center"
                    >
                      Replay
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
