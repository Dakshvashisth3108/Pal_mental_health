export type PalErrorCode = 'AI_UNAVAILABLE' | 'PARSE_ERROR' | 'RATE_LIMITED' | 'INVALID_INPUT' | 'STORAGE_ERROR' | 'NETWORK_ERROR';

export class PalError extends Error {
  public readonly code: PalErrorCode;
  public readonly userMessage: string;
  public readonly retryable: boolean;

  constructor(
    message: string,
    code: PalErrorCode,
    userMessage: string,
    retryable: boolean = false
  ) {
    super(message);
    this.name = 'PalError';
    this.code = code;
    this.userMessage = userMessage;
    this.retryable = retryable;
  }
}
