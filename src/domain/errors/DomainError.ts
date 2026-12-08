export type DomainErrorCode =
  | "VALIDATION_ERROR"
  | "BOT_VERIFICATION_FAILED"
  | "RATE_LIMITED"
  | "UNSUPPORTED_URL"
  | "UNAUTHORIZED"
  | "NETWORK_ERROR"
  | "SERVER_ERROR";

export class DomainError extends Error {
  readonly code: DomainErrorCode;
  readonly statusCode: number;

  constructor(
    message: string,
    code: DomainErrorCode = "SERVER_ERROR",
    statusCode = 500
  ) {
    super(message);
    this.name = "DomainError";
    this.code = code;
    this.statusCode = statusCode;
  }
}
