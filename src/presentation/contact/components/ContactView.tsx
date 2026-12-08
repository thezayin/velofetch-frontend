"use client";

import Link from "next/link";
import { TurnstileWidget } from "@/presentation/shared/TurnstileWidget";
import { useContactMvi } from "../mvi/useContactMvi";

export function ContactView() {
  const { state, dispatch } = useContactMvi();

  return (
    <div className="min-h-screen bg-zinc-950 px-4 py-12 text-zinc-100">
      <div className="mx-auto max-w-xl">
        <Link href="/" className="text-sm text-emerald-400 hover:underline">
          ← Back to Downloader
        </Link>
        <h1 className="mt-4 text-3xl font-bold">Contact & DMCA</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Report copyright concerns or reach the VeloFetch team.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            dispatch({ type: "SUBMIT_CONTACT" });
          }}
          className="mt-6 space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-6"
        >
          <input
            type="text"
            required
            placeholder="Your Name"
            value={state.name}
            onChange={(e) =>
              dispatch({
                type: "FIELD_CHANGED",
                field: "name",
                value: e.target.value,
              })
            }
            className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm"
          />
          <input
            type="email"
            required
            placeholder="Email Address"
            value={state.email}
            onChange={(e) =>
              dispatch({
                type: "FIELD_CHANGED",
                field: "email",
                value: e.target.value,
              })
            }
            className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm"
          />
          <textarea
            required
            rows={5}
            minLength={5}
            placeholder="Describe your request or include URLs..."
            value={state.message}
            onChange={(e) =>
              dispatch({
                type: "FIELD_CHANGED",
                field: "message",
                value: e.target.value,
              })
            }
            className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm"
          />

          <label className="flex items-start gap-2.5 text-xs text-zinc-300">
            <input
              type="checkbox"
              required
              checked={state.gdprConsent}
              onChange={(e) =>
                dispatch({
                  type: "CONSENT_CHANGED",
                  checked: e.target.checked,
                })
              }
              className="mt-0.5"
            />
            <span>
              I consent to VeloFetch processing this submission to respond to my
              inquiry (GDPR).
            </span>
          </label>

          <TurnstileWidget
            onToken={(token) =>
              dispatch({ type: "TURNSTILE_VERIFIED", token })
            }
          />

          {state.error && (
            <div className="rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-sm text-red-200">
              {state.error}
            </div>
          )}

          {state.referenceId && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 px-4 py-3 text-sm text-emerald-200">
              Submitted. Reference ID:{" "}
              <span className="font-mono">{state.referenceId}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={state.submitting}
            className="w-full rounded-xl bg-emerald-500 py-3 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 disabled:opacity-50"
          >
            {state.submitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
}
