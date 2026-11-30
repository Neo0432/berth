import { berthApiEndpoints } from '@shared/api/berth-api/api/api-endpoints';
import type { BerthApiBuilder } from '@shared/api/berth-api/config';

import type { RegisterRequestDto } from './lib/types';

/**
 * 202 whether the email is free or taken, so the response says nothing about the account.
 * The spec describes no body for it, hence `void`.
 */
export const register = (builder: BerthApiBuilder) =>
  builder.mutation<void, RegisterRequestDto>({
    query: (body) => ({
      url: berthApiEndpoints.register,
      method: 'POST',
      body,
    }),
  });
