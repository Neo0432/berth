import { type BaseQueryFn, retry } from '@reduxjs/toolkit/query';

import { apiClient, type QueryParams } from './api-client';
import { type ApiErrorData, isRetryableStatus, toApiErrorData } from './api-error';

const RETRY_LIMIT = 2;

export interface ApiRequestArgs {
  url: string;
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  params?: QueryParams;
  body?: unknown;
}

/**
 * RTK Query on top of our own apiClient rather than fetchBaseQuery: the client
 * already builds query strings, sends the session cookie and normalises errors,
 * so every request keeps behaving the same way.
 */
const apiBaseQuery: BaseQueryFn<ApiRequestArgs, unknown, ApiErrorData> = async ({
  url,
  method = 'GET',
  params,
  body,
}) => {
  try {
    return { data: await apiClient.request(method, url, { params, body }) };
  } catch (error) {
    return { error: toApiErrorData(error) };
  }
};

/** Queries retry timeouts, rate limits and server errors; mutations never retry. */
export const baseQuery = retry(apiBaseQuery, {
  retryCondition: (error, _args, { attempt, baseQueryApi }) =>
    baseQueryApi.type === 'query' && attempt <= RETRY_LIMIT && isRetryableStatus((error as ApiErrorData).status),
});
