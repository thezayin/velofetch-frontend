"use client";

import {
  AlertCircle,
  CheckCircle2,
  ClipboardPaste,
  Download,
  History,
  Loader2,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { trackEvent } from "@/data/datasource/telemetry";
import type { MediaFormat } from "@/domain/entities/media";
import { TurnstileWidget } from "@/presentation/shared/TurnstileWidget";
import { useDownloaderMvi } from "../mvi/useDownloaderMvi";

interface DownloaderViewProps {
  headline?: string;
  subtitle?: string;
  placeholder?: string;
  activePlatform?: string;
}

const PLATFORM_ROUTES: Record<string, string> = {
  youtube: "/youtube",
  tiktok: "/tiktok",
  instagram: "/instagram",
  facebook: "/facebook",
  twitter: "/twitter",
};

function formatBytes(bytes?: number | null): string {
  if (!bytes || bytes <= 0) return "Size unknown";
  const units = ["B", "KB", "MB", "GB"];
  let val = bytes;
  let idx = 0;
  while (val >= 1024 && idx < units.length - 1) {
    val /= 1024;
    idx += 1;
  }
  return `${val.toFixed(idx === 0 ? 0 : 1)} ${units[idx]}`;
}

function formatDuration(seconds?: number | null): string | null {
  if (!seconds || seconds <= 0) return null;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function DownloaderView({
  headline = "Fast Media Downloader",
  subtitle,
  placeholder = "https://www.youtube.com/watch?v=... or TikTok / Instagram / X link",
  activePlatform,
}: DownloaderViewProps) {
  const { state, dispatch, resolveDownloadUrl } =
    useDownloaderMvi(activePlatform);

  const progressPct = useMemo(() => {
    if (!state.activeJob) return 0;
    if (state.activeJob.status === "ready") return 100;
    return Math.max(0, Math.min(100, state.activeJob.progress ?? 0));
  }, [state.activeJob]);

  const canDownloadNow =
    state.activeJob?.status === "ready" &&
    Boolean(state.activeJob.downloadUrl) &&
    state.countdownLeft === 0;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-bold tracking-tight"
          >
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-400" />
            VeloFetch
          </Link>
          <nav className="flex items-center gap-5 text-sm text-zinc-400">
            <Link href="/contact" className="hover:text-zinc-100">
              Contact / DMCA
            </Link>
            <Link href="/admin" className="hover:text-zinc-100">
              Admin DLQ
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-12">
        <div className="text-center">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            {headline}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400 sm:text-base">
            {subtitle ||
              `Paste any public video link to inspect formats and download up to ${state.config.maxFileSizeMb} MB.`}
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {state.config.supportedPlatforms.map((platform) => {
              const href = PLATFORM_ROUTES[platform];
              const isCurrent = activePlatform === platform;
              const pillClass = `rounded-full border px-3 py-1 text-xs font-medium capitalize transition ${
                isCurrent
                  ? "border-emerald-400 bg-emerald-500/15 text-emerald-300"
                  : "border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700 hover:text-zinc-100"
              }`;
              return href ? (
                <Link key={platform} href={href} className={pillClass}>
                  {platform === "twitter" ? "X / Twitter" : platform}
                </Link>
              ) : (
                <span key={platform} className={pillClass}>
                  {platform}
                </span>
              );
            })}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            dispatch({ type: "SUBMIT_INSPECT" });
          }}
          className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4 shadow-xl sm:p-6"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex flex-1">
              <input
                type="url"
                required
                value={state.url}
                onChange={(e) =>
                  dispatch({ type: "URL_CHANGED", url: e.target.value })
                }
                placeholder={placeholder}
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 py-3 pl-4 pr-11 text-sm text-zinc-100 placeholder-zinc-500 focus:border-emerald-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => dispatch({ type: "PASTE_CLIPBOARD" })}
                title="Paste from clipboard"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
              >
                <ClipboardPaste className="h-4 w-4" />
              </button>
            </div>

            <button
              type="submit"
              disabled={state.inspecting}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {state.inspecting && <Loader2 className="h-4 w-4 animate-spin" />}
              {state.inspecting ? "Inspecting..." : "Inspect Link"}
            </button>
          </div>

          <TurnstileWidget
            onToken={(token) =>
              dispatch({ type: "TURNSTILE_VERIFIED", token })
            }
            resetSignal={state.turnstileReset}
          />

          {state.inspectError && (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-sm text-red-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
              <span>{state.inspectError}</span>
            </div>
          )}
        </form>

        {(state.activeJob || state.jobError) && (
          <section className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-zinc-400">
                  Download Job
                </p>
                <p className="font-mono text-xs text-zinc-300">
                  {state.activeJob?.jobId}
                </p>
              </div>
              {state.activeJob && (
                <span className="rounded-full bg-zinc-800 px-3 py-1 text-xs font-medium capitalize text-emerald-300">
                  {state.activeJob.stage || state.activeJob.status} ({progressPct}
                  %)
                </span>
              )}
            </div>

            {state.activeJob && (
              <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-zinc-800">
                <div
                  className="h-full bg-emerald-400 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            )}

            {state.activeJob &&
              (state.activeJob.downloadedBytes ||
                state.activeJob.totalBytes) && (
                <p className="mt-2 text-xs text-zinc-400">
                  Transferred: {formatBytes(state.activeJob.downloadedBytes)}
                  {state.activeJob.totalBytes
                    ? ` / ${formatBytes(state.activeJob.totalBytes)}`
                    : ""}
                </p>
              )}

            {state.jobError && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-sm text-red-200">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                <span>{state.jobError}</span>
              </div>
            )}

            {state.activeJob?.status === "ready" &&
              state.activeJob.downloadUrl && (
                <div className="mt-4 flex flex-col items-start justify-between gap-3 rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                    <div>
                      <p className="text-sm font-medium text-emerald-200">
                        {state.activeJob.filename || "Your media file is ready"}
                      </p>
                      {state.countdownLeft > 0 && (
                        <p className="text-xs text-zinc-400">
                          Download unlocks in {state.countdownLeft}s...
                        </p>
                      )}
                    </div>
                  </div>

                  {canDownloadNow ? (
                    <a
                      href={resolveDownloadUrl(state.activeJob.downloadUrl)}
                      download={state.activeJob.filename || undefined}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent({
                          event: "file_saved_clicked",
                          platform: activePlatform,
                        })
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-emerald-400"
                    >
                      <Download className="h-4 w-4" />
                      Save File
                    </a>
                  ) : (
                    <button
                      disabled
                      className="cursor-not-allowed rounded-xl bg-zinc-800 px-5 py-2.5 text-sm font-semibold text-zinc-400"
                    >
                      Wait {state.countdownLeft}s
                    </button>
                  )}
                </div>
              )}
          </section>
        )}

        {state.inspectResult && (
          <section className="mt-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold uppercase text-emerald-300">
                  {state.inspectResult.platform}
                </span>
                <span className="text-sm text-zinc-400">
                  {state.inspectResult.count} item(s) found
                </span>
              </div>

              {state.inspectResult.isMultiVideo &&
                state.inspectResult.items.length > 1 && (
                  <button
                    onClick={() => dispatch({ type: "START_BATCH_DOWNLOAD" })}
                    className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20"
                  >
                    Download All ({state.inspectResult.items.length}) as ZIP
                  </button>
                )}
            </div>

            {state.inspectResult.items.map((item) => {
              const duration = formatDuration(item.durationSeconds);
              return (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/80 p-4 sm:flex-row"
                >
                  {item.thumbnailUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.thumbnailUrl}
                      alt={item.title}
                      className="h-36 w-full rounded-xl object-cover sm:w-56"
                    />
                  ) : (
                    <div className="flex h-36 w-full items-center justify-center rounded-xl bg-zinc-800 text-xs text-zinc-500 sm:w-56">
                      No Preview
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between gap-3">
                    <div>
                      <h2 className="line-clamp-2 text-base font-semibold text-zinc-100">
                        {item.title}
                      </h2>
                      <div className="mt-1 flex flex-wrap gap-3 text-xs text-zinc-400">
                        {item.author && <span>By {item.author}</span>}
                        {duration && <span>Duration: {duration}</span>}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                      <select
                        value={state.selectedFormats[item.id] || ""}
                        onChange={(e) =>
                          dispatch({
                            type: "FORMAT_SELECTED",
                            itemId: item.id,
                            formatId: e.target.value,
                          })
                        }
                        className="flex-1 rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-xs text-zinc-100 focus:border-emerald-400 focus:outline-none"
                      >
                        {item.formats.length === 0 ? (
                          <option value="bestvideo+bestaudio/best">
                            Best Available Quality
                          </option>
                        ) : (
                          item.formats.map((fmt: MediaFormat) => (
                            <option key={fmt.formatId} value={fmt.formatId}>
                              {fmt.qualityLabel} ({fmt.ext.toUpperCase()})
                              {fmt.isWatermarkFree ? " • No Watermark" : ""}
                              {fmt.filesizeBytes
                                ? ` • ${formatBytes(fmt.filesizeBytes)}`
                                : ""}
                            </option>
                          ))
                        )}
                      </select>

                      <button
                        onClick={() =>
                          dispatch({ type: "START_SINGLE_DOWNLOAD", item })
                        }
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-5 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-emerald-400"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </section>
        )}

        {state.history.length > 0 && (
          <section className="mt-12 border-t border-zinc-800/80 pt-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-zinc-300">
                <History className="h-4 w-4 text-emerald-400" />
                Recent Downloads (Stored Locally)
              </div>
              <button
                onClick={() => dispatch({ type: "CLEAR_HISTORY" })}
                className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-300"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear
              </button>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {state.history.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() =>
                    dispatch({
                      type: "SELECT_HISTORY_ITEM",
                      sourceUrl: entry.sourceUrl,
                    })
                  }
                  className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 p-3 text-left transition hover:border-zinc-700"
                >
                  {entry.thumbnailUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={entry.thumbnailUrl}
                      alt=""
                      className="h-12 w-20 shrink-0 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="flex h-12 w-20 shrink-0 items-center justify-center rounded-lg bg-zinc-800 text-[10px] uppercase text-zinc-500">
                      {entry.platform}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium text-zinc-200">
                      {entry.title}
                    </p>
                    <p className="mt-0.5 text-[11px] capitalize text-zinc-500">
                      {entry.platform} • Click to re-load link
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
