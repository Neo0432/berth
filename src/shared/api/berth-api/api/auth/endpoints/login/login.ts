import type { BerthApiBuilder } from '@shared/api/berth-api/config';

import { berthApiEndpoints } from '../../../api-endpoints';

import type { LoginRequestDto, LoginResponseDto } from './lib/types';

export const login = (builder: BerthApiBuilder) =>
  builder.mutation<LoginResponseDto, LoginRequestDto>({
    query: (body) => ({
      url: berthApiEndpoints.login,
      method: 'POST',
      body,
    }),
  });
