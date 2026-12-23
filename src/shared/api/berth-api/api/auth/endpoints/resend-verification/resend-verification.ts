import { berthApiEndpoints } from '@shared/api/berth-api/api/api-endpoints';
import type { BerthApiBuilder } from '@shared/api/berth-api/config';

import type { ResendVerificationRequestDto } from './lib/types';

/** 202 for any valid email; the backend mails only an unverified account, at most once a minute. */
export const resendVerification = (builder: BerthApiBuilder) =>
  builder.mutation<void, ResendVerificationRequestDto>({
    query: (body) => ({ url: berthApiEndpoints.resendVerification, method: 'POST', body }),
  });
