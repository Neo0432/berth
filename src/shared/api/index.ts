// Safe to import from server components. RTK Query pulls in React-Redux, so client
// code imports requests and hooks from '@shared/api/berth-api' directly.
export { apiClient, type QueryParams, type RequestOptions } from './api-client';
export { ApiError, type ApiErrorData, isApiError, isRetryableStatus, toApiErrorData } from './api-error';
export type { ShowcaseDto } from './berth-api/api/showcase/lib/types';
