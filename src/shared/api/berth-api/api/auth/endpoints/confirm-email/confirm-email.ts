import { berthApiEndpoints } from '@shared/api/berth-api/api/api-endpoints';
import type { BerthApiBuilder } from '@shared/api/berth-api/config';

import type { ConfirmEmailRequestDto } from './lib/types';

/** 204, also when the email was already verified. */
export const confirmEmail = (builder: BerthApiBuilder) =>
  builder.mutation<void, ConfirmEmailRequestDto>({
    query: (body) => ({ url: berthApiEndpoints.confirmEmail, method: 'POST', body }),
  });
