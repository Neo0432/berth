'use client';

import { ForgotPasswordForm, SignInForm, SignUpForm } from '@features/auth';
import { useAuthModal } from '@features/auth';

import { ModalDefault } from '@shared/ui/modal-default';
import { Switch } from '@shared/ui/switch';

import { MODAL_LABLES } from './model/constants';
import { getClasses } from './styles/get-classes';

export const AuthWidget = () => {
  const { cnRoot } = getClasses();

  const { isOpen, open, close, route } = useAuthModal();

  return (
    <ModalDefault
      className={cnRoot}
      title={MODAL_LABLES[route ?? 'sign-in'].title}
      description={MODAL_LABLES[route ?? 'sign-in'].description}
      size="m"
      isOpen={isOpen()}
      onClose={close}
    >
      <ModalDefault.Body>
        <Switch expression={route}>
          <Switch.Case isDefault caseExpression="sign-in">
            <SignInForm onSignUp={() => open('sign-up')} onForgotPassword={() => open('forgot-password')} />
          </Switch.Case>
          <Switch.Case caseExpression="sign-up">
            <SignUpForm onSignIn={() => open('sign-in')} />
          </Switch.Case>
          <Switch.Case caseExpression="forgot-password">
            <ForgotPasswordForm onBackToSignIn={() => open('sign-in')} />
          </Switch.Case>
        </Switch>
      </ModalDefault.Body>
    </ModalDefault>
  );
};
