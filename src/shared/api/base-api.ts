import { createApi } from '@reduxjs/toolkit/query/react';

import { baseQuery } from './base-query';

/**
 * The one RTK Query API of the app. It has no endpoints of its own: each FSD
 * slice adds its requests with `baseApi.injectEndpoints` in its `api/` segment,
 * and its tags with `enhanceEndpoints`, so `shared` stays free of domain names.
 */
export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery,
  refetchOnMountOrArgChange: 30,
  keepUnusedDataFor: 300,
  endpoints: () => ({}),
});
