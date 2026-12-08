"use client";

import React from "react";
import { Check, Mail, Phone, Send } from "lucide-react";
import { AppShell } from "@/presentation/shared/components/AppShell";
import { TurnstileWidget } from "@/presentation/shared/components/TurnstileWidget";
import { useContactMvi } from "../mvi/useContactMvi";

export function ContactPageScreen() {
  const { state, dispatch } = useContactMvi();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({ type: "SUBMIT_CONTACT" });
  };

  return (
    <AppShell>
      <section className="max-w-3xl mx-auto px-4 py-14 sm:py-20">
        <div className="text-center mb-10">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#4F46E5]">
            Support, DMCA & GDPR Requests
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A] mt-2">
            Contact VeloFetch
          </h1>
          <p className="text-sm text-[#475569] mt-2">
            Reach our London compliance and support team directly.
          </p>
        </div>

        <div className="optical-glass rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-200/80 text-xs font-mono text-[#475569]">
            <a href="mailto:support@velofetch.app" className="flex items-center gap-2 hover:text-[#4F46E5]">
              <Mail className="w-4 h-4 text-[#4F46E5]" />
              <span>support@velofetch.app</span>
            </a>
            <a href="tel:+442079460958" className="flex items-center gap-2 hover:text-[#4F46E5]">
              <Phone className="w-4 h-4 text-[#10B981]" />
              <span>+44 20 7946 0958 • London, UK</span>
            </a>
          </div>

          {state.referenceId ? (
            <div className="text-center py-8 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#10B981]/15 border border-[#10B981]/25 text-emerald-600 flex items-center justify-center mx-auto">
                <Check className="w-6 h-6" />
              </div>
              <h2 className="font-display font-bold text-xl text-[#0F172A]">
                Inquiry Received
              </h2>
              <p className="text-sm text-[#475569]">
                Reference ID:{" "}
                <span className="font-mono font-bold text-[#0F172A]">
                  {state.referenceId}
                </span>
              </p>
              <button
                type="button"
                onClick={() => dispatch({ type: "RESET_CONTACT" })}
                className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#0F172A] cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={state.name}
                  onChange={(e) =>
                    dispatch({
                      type: "FIELD_CHANGED",
                      field: "name",
                      value: e.target.value,
                    })
                  }
                  placeholder="Alex Morgan"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-slate-200 text-sm text-[#0F172A] focus:outline-none focus:border-[#4F46E5]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={state.email}
                  onChange={(e) =>
                    dispatch({
                      type: "FIELD_CHANGED",
                      field: "email",
                      value: e.target.value,
                    })
                  }
                  placeholder="alex@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-slate-200 text-sm text-[#0F172A] focus:outline-none focus:border-[#4F46E5]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                  Message / DMCA URL Details
                </label>
                <textarea
                  rows={5}
                  required
                  value={state.message}
                  onChange={(e) =>
                    dispatch({
                      type: "FIELD_CHANGED",
                      field: "message",
                      value: e.target.value,
                    })
                  }
                  placeholder="Describe your support inquiry, GDPR request, or copyright notice..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-slate-200 text-sm text-[#0F172A] focus:outline-none focus:border-[#4F46E5] resize-none"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs text-[#475569] cursor-pointer">
                <input
                  type="checkbox"
                  checked={state.gdprConsent}
                  onChange={(e) =>
                    dispatch({
                      type: "CONSENT_CHANGED",
                      checked: e.target.checked,
                    })
                  }
                  className="mt-0.5 rounded border-slate-300"
                />
                <span>
                  I agree to GDPR processing of this submission for support response.
                </span>
              </label>

              <TurnstileWidget
                onToken={(token) =>
                  dispatch({ type: "TURNSTILE_VERIFIED", token })
                }
              />

              {state.error && (
                <p className="text-xs text-red-600 font-semibold">{state.error}</p>
              )}

              <button
                type="submit"
                disabled={state.submitting}
                className="btn-kinetic w-full py-3 rounded-xl font-display font-bold text-sm text-white flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{state.submitting ? "Sending..." : "Submit Inquiry"}</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </section>
    </AppShell>
  );
}
