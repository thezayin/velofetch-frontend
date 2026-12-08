import { DomainError, type DomainErrorCode } from "@/domain/errors/DomainError";
import { createRequestId, trackEvent } from "./telemetry";

export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"
).replace(/\/$/, "");

function mapStatusToErrorCode(status: number): DomainErrorCode {
  if (status === 400) return "UNSAFE_URL";
  if (status === 401 || status === 403) return "UNAUTHORIZED";
  if (status === 404) return "NOT_FOUND";
  if (status === 422) return "EXTRACTION_FAILED";
  if (status === 429) return "RATE_LIMITED";
  if (status === 451) return "BLOCKED_DOMAIN";
  return "SERVER_ERROR";
}

export class HttpApiClient {
  async requestJson<T>(
    path: string,
    init?: RequestInit,
    actionName = "api_request"
  ): Promise<T> {
    const requestId = createRequestId();
    let res: Response;

    try {
      res = await fetch(`${API_BASE_URL}${path}`, {
        ...init,
        headers: {
          "Content-Type": "application/json",
          "X-Request-ID": requestId,
          ...(init?.headers || {}),
        },
      });
    } catch (networkErr) {
      const msg =
        networkErr instanceof Error
          ? networkErr.message
          : "Network connection failed.";
      trackEvent({
        event: `${actionName}_network_error`,
        requestId,
        status: 0,
        detail: msg,
      });
      throw new DomainError(
        "NETWORK_ERROR",
        "Unable to reach VeloFetch server. If using free tier, it may be waking up—please retry in a few seconds.",
        0,
        requestId
      );
    }

    if (!res.ok) {
      let detail = `Request failed (${res.status})`;
      try {
        const data = await res.json();
        if (typeof data?.detail === "string") {
          detail = data.detail;
        } else if (Array.isArray(data?.detail)) {
          detail = data.detail
            .map((d: { msg?: string }) => d.msg || "Validation error")
            .join(", ");
        }
      } catch {
        // ignore non-JSON body
      }

      trackEvent({
        event: `${actionName}_http_error`,
        requestId,
        status: res.status,
        detail,
      });

      throw new DomainError(
        mapStatusToErrorCode(res.status),
        detail,
        res.status,
        requestId
      );
    }

    return res.json() as Promise<T>;
  }
}
