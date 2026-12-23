import { berthApiCore } from '@shared/api/berth-api/config';

import { confirmEmail } from './confirm-email/confirm-email';
import { login } from './login/login';
import { register } from './register/register';
import { resendVerification } from './resend-verification/resend-verification';

export const authApiInjector = berthApiCore.injectEndpoints({
  endpoints: (builder) => ({
    login: login(builder),
    register: register(builder),
    confirmEmail: confirmEmail(builder),
    resendVerification: resendVerification(builder),
  }),
});
