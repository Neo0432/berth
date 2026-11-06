import { createApi } from '@reduxjs/toolkit/query/react';

import { baseQuery } from './base-query';
import { cacheTags } from './cache-tags';

/**
 * The one RTK Query API of the app. It has no endpoints of its own: every request
 * family in `berth-api/api` injects its own, and `api-combiner` gathers them.
 */
export const berthApiCore = createApi({
  reducerPath: 'berthApi',
  baseQuery,
  tagTypes: cacheTags,
  refetchOnMountOrArgChange: 30,
  keepUnusedDataFor: 300,
  endpoints: () => ({}),
});
