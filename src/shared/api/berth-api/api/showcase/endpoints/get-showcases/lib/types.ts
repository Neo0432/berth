import type { PaginatedResponse } from '@shared/types';

import type { ShowcaseDto } from '../../../lib/types';

// TODO: hand-written until the backend has /showcases, see `showcase/lib/types.ts`.
export interface GetShowcasesRequestDto {
  page?: number;
  pageSize?: number;
}

export type GetShowcasesResponseDto = PaginatedResponse<ShowcaseDto>;
