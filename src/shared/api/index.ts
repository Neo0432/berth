// Safe to import from server components. The RTK Query `baseApi` pulls in React
// hooks, so client code imports it from '@shared/api/base-api' directly.
export { apiClient, type QueryParams, type RequestOptions } from './api-client';
export { ApiError, type ApiErrorData, isApiError, isRetryableStatus, toApiErrorData } from './api-error';
export type { ApiRequestArgs } from './base-query';
export type { ShowcaseDto } from './types/showcase';
