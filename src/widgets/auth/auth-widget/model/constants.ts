import type { AuthModalRoute } from '@features/auth';

import type { ModalDefaultProps } from '@shared/ui/modal-default';

type AuthFormRoute = Exclude<AuthModalRoute, 'email-confirm'>;

export const getModalLabels = (route: AuthFormRoute) => {
  const labels: Record<AuthFormRoute, Pick<ModalDefaultProps, 'title' | 'description'>> = {
    'sign-in': {
      title: 'Log In to Berth',
    },
    'sign-up': {
      title: 'Create Your Account',
      description: 'Post projects, join teams, keep a record of what you ship.',
    },
    'forgot-password': {
      title: 'Reset Your Password',
      description: 'Enter the email you signed up with. The link works for 1 hour.',
    },
  };

  return labels[route];
};
