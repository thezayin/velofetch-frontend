"use client";

import { useCallback, useReducer, useRef } from "react";
import { appContainer } from "@/data/di/container";
import { DomainError } from "@/domain/errors/DomainError";
import {
  initialContactState,
  type ContactIntent,
} from "./ContactContract";
import { contactReducer } from "./contactReducer";

export function useContactMvi() {
  const [state, rawDispatch] = useReducer(contactReducer, initialContactState);
  const stateRef = useRef(state);
  stateRef.current = state;

  const dispatch = useCallback(async (intent: ContactIntent) => {
    if (intent.type !== "SUBMIT_CONTACT") {
      rawDispatch(intent);
      return;
    }

    const current = stateRef.current;
    rawDispatch({ type: "SUBMIT_LOADING" });

    try {
      const receipt = await appContainer.submitContactUseCase.execute({
        name: current.name,
        email: current.email,
        message: current.message,
        gdprConsent: current.gdprConsent,
        turnstileToken: current.turnstileToken,
      });
      rawDispatch({
        type: "SUBMIT_SUCCESS",
        referenceId: receipt.referenceId,
      });
    } catch (err) {
      const msg =
        err instanceof DomainError
          ? err.message
          : "Unable to send your message right now. Please try again.";
      rawDispatch({ type: "SUBMIT_FAILURE", error: msg });
    }
  }, []);

  return { state, dispatch };
}
