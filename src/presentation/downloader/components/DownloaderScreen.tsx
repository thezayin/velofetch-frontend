"use client";

import React, { useMemo } from "react";
import type { Platform } from "@/domain/entities/media";
import { InspectUrlUseCase } from "@/domain/usecase/InspectUrlUseCase";
import { AppShell } from "@/presentation/shared/components/AppShell";
import { SponsoredSlot } from "@/presentation/shared/components/SponsoredSlot";
import { TurnstileWidget } from "@/presentation/shared/components/TurnstileWidget";
import type { FaqItem } from "@/presentation/shared/seo/seo";
import { useDownloaderMvi } from "../mvi/useDownloaderMvi";
import { AuroraHero } from "./AuroraHero";
import { DownloadProgressToast } from "./DownloadProgressToast";
import { LandingSections } from "./LandingSections";
import { PageScannerGrid } from "./PageScannerGrid";
import { PlatformDemoPills } from "./PlatformDemoPills";
import { SingleResultCard } from "./SingleResultCard";
import { UniversalInputBar } from "./UniversalInputBar";

export interface DownloaderScreenProps {
  initialPlatform?: Platform;
  headline?: string;
  subtitle: string;
  placeholder?: string;
  faqs: FaqItem[];
}

export function DownloaderScreen({
  initialPlatform = "generic",
  headline,
  subtitle,
  placeholder = "Paste TikTok, Instagram, YouTube, or any webpage URL...",
  faqs,
}: DownloaderScreenProps) {
  const { state, dispatch } = useDownloaderMvi();

  const detectedPlatform = useMemo<Platform>(() => {
    if (!state.url.trim()) return initialPlatform;
    const detected = InspectUrlUseCase.detectPlatform(state.url);
    return detected === "generic" ? initialPlatform : detected;
  }, [state.url, initialPlatform]);

  const isMultiVideo = Boolean(
    state.inspectResult &&
      (state.inspectResult.isMultiVideo || state.inspectResult.items.length > 1)
  );

  return (
    <AppShell>
      <AuroraHero
        platform={detectedPlatform}
        focused={state.url.trim().length > 0}
        headline={headline}
        subtitle={subtitle}
      >
        <UniversalInputBar
          url={state.url}
          platform={detectedPlatform}
          placeholder={placeholder}
          inspecting={state.inspecting}
          scanBeamActive={state.scanBeamActive}
          onUrlChange={(url) => dispatch({ type: "URL_CHANGED", url })}
          onClear={() => dispatch({ type: "CLEAR_URL" })}
          onPaste={() => dispatch({ type: "PASTE_CLIPBOARD" })}
          onSubmit={() => dispatch({ type: "SUBMIT_INSPECT" })}
        />

        <div className="mt-3 flex justify-center">
          <TurnstileWidget
            key={state.turnstileReset}
            onToken={(token) =>
              dispatch({ type: "TURNSTILE_VERIFIED", token })
            }
          />
        </div>

        {state.inspectError && (
          <div
            role="alert"
            className="mt-4 max-w-3xl mx-auto rounded-2xl border border-red-200 bg-red-50/90 px-4 py-3 text-left text-xs sm:text-sm text-red-700 font-medium shadow-sm"
          >
            {state.inspectError}
          </div>
        )}

        <PlatformDemoPills
          onSelectUrl={(sampleUrl) =>
            dispatch({ type: "URL_CHANGED", url: sampleUrl })
          }
        />

        <div className="mt-8">
          <SponsoredSlot visible={state.config.adsEnabled} />
        </div>
      </AuroraHero>

      {state.inspectResult && (
        <section className="relative z-10 max-w-5xl mx-auto px-4 pb-10">
          {isMultiVideo ? (
            <PageScannerGrid
              sourceUrl={state.inspectResult.sourceUrl}
              items={state.inspectResult.items}
              selectedItemIds={state.selectedItemIds}
              onToggleItem={(itemId) =>
                dispatch({ type: "TOGGLE_ITEM_SELECTION", itemId })
              }
              onToggleSelectAll={() =>
                dispatch({ type: "TOGGLE_SELECT_ALL" })
              }
              onDownloadSingle={(item) =>
                dispatch({ type: "START_SINGLE_DOWNLOAD", item })
              }
              onDownloadBatch={() =>
                dispatch({ type: "START_BATCH_DOWNLOAD" })
              }
            />
          ) : (
            state.inspectResult.items[0] && (
              <SingleResultCard
                item={state.inspectResult.items[0]}
                selectedFormatId={
                  state.selectedFormats[state.inspectResult.items[0].id] ||
                  state.inspectResult.items[0].formats[0]?.formatId ||
                  ""
                }
                onSelectFormat={(formatId) =>
                  dispatch({
                    type: "FORMAT_SELECTED",
                    itemId: state.inspectResult!.items[0].id,
                    formatId,
                  })
                }
                onDownloadFormat={(formatId) =>
                  dispatch({
                    type: "START_SINGLE_DOWNLOAD",
                    item: state.inspectResult!.items[0],
                    formatId,
                  })
                }
              />
            )
          )}

          <div className="mt-8">
            <SponsoredSlot
              visible={state.config.adsEnabled}
              minHeightClass="min-h-[96px]"
              caption="Post-Result Display Container • Visually Separated from Download Triggers"
            />
          </div>
        </section>
      )}

      <LandingSections faqs={faqs} />

      <DownloadProgressToast
        visible={state.toastVisible}
        job={state.activeJob}
        error={state.jobError}
        countdownLeft={state.countdownLeft}
        onDismiss={() => dispatch({ type: "DISMISS_TOAST" })}
      />
    </AppShell>
  );
}
