"use client";

import { useCallback, useReducer } from "react";
import { container } from "@/di/container";
import { toUserMessage } from "@/domain/errors/DomainError";
import {
  type ContactIntent,
  contactReducer,
  initialContactState,
} from "./ContactContract";

export function useContactMvi() {
  const [state, rawDispatch] = useReducer(contactReducer, initialContactState);

  const dispatch = useCallback(
    async (intent: ContactIntent) => {
      if (intent.type !== "SUBMIT_CONTACT") {
        rawDispatch(intent);
        return;
      }

      rawDispatch({ type: "SUBMIT_LOADING" });
      try {
        const receipt = await container.submitContactUseCase.execute({
          name: state.name,
          email: state.email,
          message: state.message,
          gdprConsent: state.gdprConsent,
          turnstileToken: state.turnstileToken,
        });
        rawDispatch({
          type: "SUBMIT_SUCCESS",
          referenceId: receipt.referenceId,
        });
      } catch (err) {
        rawDispatch({
          type: "SUBMIT_FAILURE",
          error: toUserMessage(err, "Failed to submit message."),
        });
      }
    },
    [state]
  );

  return { state, dispatch };
}
