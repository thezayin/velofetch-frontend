"use client";

import { useCallback, useEffect, useReducer, useRef } from "react";
import { appContainer } from "@/data/di/container";
import {
  initialConsentState,
  type ConsentIntent,
} from "./ConsentContract";
import { consentReducer } from "./consentReducer";

export function useConsentMvi() {
  const [state, rawDispatch] = useReducer(consentReducer, initialConsentState);
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    const saved = appContainer.manageConsentUseCase.load();
    appContainer.telemetry.applyConsent(saved);
    if (saved) {
      rawDispatch({
        type: "LOADED",
        analytics: saved.analytics,
        ads: saved.ads,
        hasSavedChoice: true,
      });
    } else {
      rawDispatch({
        type: "LOADED",
        analytics: true,
        ads: true,
        hasSavedChoice: false,
      });
    }
  }, []);

  const dispatch = useCallback((intent: ConsentIntent) => {
    const current = stateRef.current;

    if (intent.type === "ACCEPT_ALL") {
      const prefs = appContainer.manageConsentUseCase.save(true, true);
      appContainer.telemetry.applyConsent(prefs);
    } else if (intent.type === "REJECT_NON_ESSENTIAL") {
      const prefs = appContainer.manageConsentUseCase.save(false, false);
      appContainer.telemetry.applyConsent(prefs);
    } else if (intent.type === "SAVE_CUSTOM") {
      const prefs = appContainer.manageConsentUseCase.save(
        current.analytics,
        current.ads
      );
      appContainer.telemetry.applyConsent(prefs);
    }

    rawDispatch(intent);
  }, []);

  return { state, dispatch };
}
