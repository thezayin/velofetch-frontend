"use client";

import React, { useState } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ContactModal } from "@/presentation/contact/components/ContactModal";
import { useConsentMvi } from "@/presentation/consent/mvi/useConsentMvi";
import { GdprBanner } from "@/presentation/consent/components/GdprBanner";
import { GdprPreferencesModal } from "@/presentation/consent/components/GdprPreferencesModal";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [contactOpen, setContactOpen] = useState(false);
  const { state: consentState, dispatch: consentDispatch } = useConsentMvi();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onOpenContact={() => setContactOpen(true)} />
      <main className="flex-1 relative overflow-hidden">{children}</main>
      <Footer
        onOpenContact={() => setContactOpen(true)}
        onOpenGdpr={() => consentDispatch({ type: "OPEN_PREFERENCES" })}
      />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      <GdprBanner
        visible={consentState.bannerVisible}
        onCustomize={() => consentDispatch({ type: "OPEN_PREFERENCES" })}
        onRejectNonEssential={() =>
          consentDispatch({ type: "REJECT_NON_ESSENTIAL" })
        }
        onAcceptAll={() => consentDispatch({ type: "ACCEPT_ALL" })}
      />
      <GdprPreferencesModal
        open={consentState.modalOpen}
        analytics={consentState.analytics}
        ads={consentState.ads}
        onClose={() => consentDispatch({ type: "CLOSE_PREFERENCES" })}
        onToggleAnalytics={() =>
          consentDispatch({ type: "TOGGLE_ANALYTICS" })
        }
        onToggleAds={() => consentDispatch({ type: "TOGGLE_ADS" })}
        onRejectNonEssential={() =>
          consentDispatch({ type: "REJECT_NON_ESSENTIAL" })
        }
        onSavePreferences={() => consentDispatch({ type: "SAVE_CUSTOM" })}
      />
    </div>
  );
}
