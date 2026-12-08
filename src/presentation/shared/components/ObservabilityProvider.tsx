"use client";

import { useEffect } from "react";
import { appContainer } from "@/data/di/container";

export function ObservabilityProvider() {
  useEffect(() => {
    const saved = appContainer.manageConsentUseCase.load();
    appContainer.telemetry.applyConsent(saved);
  }, []);

  return null;
}
