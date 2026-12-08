import { DomainError, type DomainErrorCode } from "@/domain/errors/DomainError";

export interface RequestOptions {
  method?: "GET" | "POST" | "DELETE";
  body?: unknown;
  headers?: Record<string, string>;
  signal?: AbortSignal;
}

export class HttpApiClient {
  readonly baseUrl: string;

  constructor(baseUrl?: string) {
    const raw =
      baseUrl ??
      process.env.NEXT_PUBLIC_API_BASE_URL ??
      "https://velofetch-backend.onrender.com";
    this.baseUrl = raw.replace(/\/+$/, "");
  }

  resolveUrl(path: string): string {
    if (/^https?:\/\//i.test(path)) return path;
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    return `${this.baseUrl}${normalizedPath}`;
  }

  private createRequestId(): string {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
    return `vf-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }

  private mapStatusToCode(status: number, detail: string): DomainErrorCode {
    const lower = detail.toLowerCase();
    if (status === 401) return "UNAUTHORIZED";
    if (status === 403 || lower.includes("bot verification") || lower.includes("turnstile")) {
      return "BOT_VERIFICATION_FAILED";
    }
    if (status === 429) return "RATE_LIMITED";
    if (status === 400 || status === 422) {
      if (lower.includes("unsupported")) return "UNSUPPORTED_URL";
      return "VALIDATION_ERROR";
    }
    return "SERVER_ERROR";
  }

  async request<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const url = this.resolveUrl(path);
    const headers: Record<string, string> = {
      "X-Request-Id": this.createRequestId(),
      ...(options.headers ?? {}),
    };

    if (options.body !== undefined) {
      headers["Content-Type"] = "application/json";
    }

    let response: Response;
    try {
      response = await fetch(url, {
        method: options.method ?? "GET",
        headers,
        body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
        signal: options.signal,
      });
    } catch {
      throw new DomainError(
        "Unable to reach VeloFetch servers. Please check your connection and try again.",
        "NETWORK_ERROR",
        0
      );
    }

    if (!response.ok) {
      let detail = `Request failed with status ${response.status}`;
      try {
        const errJson = await response.json();
        if (typeof errJson?.detail === "string") {
          detail = errJson.detail;
        } else if (Array.isArray(errJson?.detail) && errJson.detail[0]?.msg) {
          detail = String(errJson.detail[0].msg);
        } else if (typeof errJson?.message === "string") {
          detail = errJson.message;
        }
      } catch {
        // Fallback to status message if response is non-JSON
      }

      throw new DomainError(
        detail,
        this.mapStatusToCode(response.status, detail),
        response.status
      );
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return (await response.json()) as T;
  }
}
