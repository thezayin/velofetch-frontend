"use client";

import { useEffect } from "react";
import { initObservability } from "@/data/datasource/telemetry";

export function ObservabilityProvider() {
  useEffect(() => {
    initObservability();
  }, []);

  return null;
}
