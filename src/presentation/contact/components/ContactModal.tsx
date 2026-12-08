"use client";

import React from "react";
import { Check, Send, X } from "lucide-react";
import { useContactMvi } from "../mvi/useContactMvi";
import { TurnstileWidget } from "@/presentation/shared/components/TurnstileWidget";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const { state, dispatch } = useContactMvi();

  if (!open) return null;

  const handleClose = () => {
    dispatch({ type: "RESET_CONTACT" });
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({ type: "SUBMIT_CONTACT" });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={handleClose}
        className="absolute inset-0 bg-[#0F172A]/45 backdrop-blur-sm"
      />
      <div className="relative z-10 w-full max-w-md optical-glass rounded-3xl p-6 sm:p-7 animate-spring">
        <div className="flex items-center justify-between gap-4 mb-5">
          <div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#4F46E5]">
              Direct Support
            </span>
            <h2 className="font-display font-bold text-xl text-[#0F172A] mt-0.5">
              Contact Us
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-[#0F172A] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {state.referenceId ? (
          <div className="text-center py-6 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#10B981]/15 border border-[#10B981]/25 text-emerald-600 flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-lg text-[#0F172A]">
              Message Sent
            </h3>
            <p className="text-xs sm:text-sm text-[#475569] max-w-xs mx-auto">
              Thanks for reaching out. Our London support team will reply to your email shortly. Ref:{" "}
              <span className="font-mono font-semibold text-[#0F172A]">
                {state.referenceId}
              </span>
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#0F172A] mt-2 cursor-pointer"
            >
              Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="contactName"
                className="block text-xs font-semibold text-[#0F172A] mb-1.5"
              >
                Full Name
              </label>
              <input
                id="contactName"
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
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-slate-200 text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/15 transition-all"
              />
            </div>

            <div>
              <label
                htmlFor="contactEmail"
                className="block text-xs font-semibold text-[#0F172A] mb-1.5"
              >
                Email Address
              </label>
              <input
                id="contactEmail"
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
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-slate-200 text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/15 transition-all"
              />
            </div>

            <div>
              <label
                htmlFor="contactMessage"
                className="block text-xs font-semibold text-[#0F172A] mb-1.5"
              >
                Message Body
              </label>
              <textarea
                id="contactMessage"
                rows={4}
                required
                value={state.message}
                onChange={(e) =>
                  dispatch({
                    type: "FIELD_CHANGED",
                    field: "message",
                    value: e.target.value,
                  })
                }
                placeholder="How can we help you today?"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-slate-200 text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/15 transition-all resize-none"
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
                className="mt-0.5 rounded border-slate-300 text-[#4F46E5]"
              />
              <span>
                I consent to VeloFetch processing my message under GDPR privacy standards.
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
              className="btn-kinetic w-full py-3 rounded-xl font-display font-bold text-sm text-white flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <span>{state.submitting ? "Sending..." : "Send Message"}</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
