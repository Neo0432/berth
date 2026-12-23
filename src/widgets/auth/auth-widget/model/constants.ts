import type { createTranslator, Messages } from 'next-intl';

import type { AuthModalRoute } from '@features/auth';

import type { ModalDefaultProps } from '@shared/ui/modal-default';

type AuthFormRoute = Exclude<AuthModalRoute, 'email-confirm'>;
type ModalLabelsTranslator = ReturnType<typeof createTranslator<Messages, 'common.auth.modals'>>;

export const getModalLabels = (route: AuthFormRoute, t: ModalLabelsTranslator) => {
  const labels: Record<AuthFormRoute, Pick<ModalDefaultProps, 'title' | 'description'>> = {
    'sign-in': {
      title: t('signIn.title'),
    },
    'sign-up': {
      title: t('signUp.title'),
      description: t('signUp.description'),
    },
    'forgot-password': {
      title: t('forgotPassword.title'),
      description: t('forgotPassword.description'),
    },
  };

  return labels[route];
};
