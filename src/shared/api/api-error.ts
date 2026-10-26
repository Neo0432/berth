/** Retrying a 4xx is pointless — the response will not change. */
export const isRetryableStatus = (status: number) => status === 408 || status === 429 || status >= 500;

/**
 * The only error type the api layer throws outwards.
 * Thanks to it the UI never has to guess what shape an error has.
 */
export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details: unknown;

  constructor(params: { status: number; code?: string | undefined; message: string; details?: unknown }) {
    super(params.message);

    this.name = 'ApiError';
    this.status = params.status;
    this.code = params.code ?? 'unknown_error';
    this.details = params.details;
  }

  get isUnauthorized() {
    return this.status === 401;
  }

  get isForbidden() {
    return this.status === 403;
  }

  get isNotFound() {
    return this.status === 404;
  }

  get isRetryable() {
    return isRetryableStatus(this.status);
  }
}

export const isApiError = (error: unknown): error is ApiError => error instanceof ApiError;

/**
 * ApiError as plain data. RTK Query keeps errors in the store, and the store only
 * takes serializable values, so a class instance cannot go there as is.
 */
export interface ApiErrorData {
  status: number;
  code: string;
  message: string;
  details?: unknown;
}

/** `status: 0` means the request never got a response: offline, DNS, CORS. */
export const toApiErrorData = (error: unknown): ApiErrorData =>
  isApiError(error)
    ? { status: error.status, code: error.code, message: error.message, details: error.details }
    : { status: 0, code: 'network_error', message: error instanceof Error ? error.message : 'Network error' };
