export type DomainErrorCode =
  | "INVALID_INPUT"
  | "UNSAFE_URL"
  | "BLOCKED_DOMAIN"
  | "EXTRACTION_FAILED"
  | "RATE_LIMITED"
  | "UNAUTHORIZED"
  | "NOT_FOUND"
  | "NETWORK_ERROR"
  | "SERVER_ERROR";

export class DomainError extends Error {
  readonly code: DomainErrorCode;
  readonly status: number;
  readonly requestId?: string;

  constructor(
    code: DomainErrorCode,
    message: string,
    status = 400,
    requestId?: string
  ) {
    super(message);
    this.name = "DomainError";
    this.code = code;
    this.status = status;
    this.requestId = requestId;
  }
}

export function toUserMessage(err: unknown, fallback: string): string {
  if (err instanceof DomainError) return err.message;
  if (err instanceof Error && err.message) return err.message;
  return fallback;
}
