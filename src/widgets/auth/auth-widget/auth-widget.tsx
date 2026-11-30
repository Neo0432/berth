'use client';

import { useTranslations } from 'next-intl';

import { ConfirmEmailModal, ForgotPasswordForm, SignInForm, SignUpForm } from '@features/auth';
import { useAuthModal } from '@features/auth';

import { ModalDefault } from '@shared/ui/modal-default';
import { Switch } from '@shared/ui/switch';

import { getModalLabels } from './model/constants';
import { getClasses } from './styles/get-classes';

export const AuthWidget = () => {
  const t = useTranslations('common.auth.modals');
  const { cnRoot } = getClasses();

  const { isOpen, open, close, route } = useAuthModal();

  if (route === 'email-confirm') {
    return <ConfirmEmailModal isOpen={isOpen()} onClose={close} />;
  }

  const { title, description } = getModalLabels(route ?? 'sign-in', t);

  return (
    <ModalDefault className={cnRoot} title={title} description={description} size="m" isOpen={isOpen()} onClose={close}>
      <ModalDefault.Body>
        <Switch expression={route}>
          <Switch.Case isDefault caseExpression="sign-in">
            <SignInForm
              onSignIn={close}
              onSignUp={() => open('sign-up')}
              onForgotPassword={() => open('forgot-password')}
            />
          </Switch.Case>
          <Switch.Case caseExpression="sign-up">
            <SignUpForm onSignIn={() => open('sign-in')} onRegistration={() => open('email-confirm')} />
          </Switch.Case>
          <Switch.Case caseExpression="forgot-password">
            <ForgotPasswordForm onBackToSignIn={() => open('sign-in')} />
          </Switch.Case>
        </Switch>
      </ModalDefault.Body>
    </ModalDefault>
  );
};
