import { berthApiEndpoints } from '@shared/api/berth-api/api/api-endpoints';
import type { BerthApiBuilder } from '@shared/api/berth-api/config';

import type { GetShowcasesRequestDto, GetShowcasesResponseDto } from './lib/types';

export const getShowcases = (builder: BerthApiBuilder) =>
  builder.query<GetShowcasesResponseDto, GetShowcasesRequestDto>({
    query: ({ page, pageSize }) => ({ url: berthApiEndpoints.getShowcases, params: { page, pageSize } }),
    providesTags: ['Showcases'],
  });
