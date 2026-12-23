/** Backend paths of every request, grouped by family. */
export const berthApiEndpoints = {
  // auth
  login: '/auth/login',
  register: '/auth/register',
  confirmEmail: '/auth/email-verification/confirm',
  resendVerification: '/auth/email-verification/resend',

  // showcase
  getShowcases: '/showcases',
} as const;
