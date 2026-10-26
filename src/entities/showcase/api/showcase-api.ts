import type { ShowcaseDto } from '@shared/api';
import { baseApi } from '@shared/api/base-api';
import type { PaginatedResponse } from '@shared/types';

export interface ShowcaseListParams {
  page?: number;
  pageSize?: number;
}

export const showcaseApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getShowcases: build.query<PaginatedResponse<ShowcaseDto>, ShowcaseListParams>({
      query: ({ page, pageSize }) => ({ url: '/showcases', params: { page, pageSize } }),
    }),
  }),
});

export const { useGetShowcasesQuery } = showcaseApi;
