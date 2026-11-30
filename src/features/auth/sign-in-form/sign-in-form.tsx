import { useTranslations } from 'next-intl';
import type { FC } from 'react';

import { Button } from '@shared/ui';
import { InputPasswordField } from '@shared/ui/inputs/input-password-field';
import { InputTextField } from '@shared/ui/inputs/input-text-field';

import { type SignInFormHookProps, useSignInForm } from './model/use-sign-in-form';
import { getClasses } from './styles/get-classes';

interface SignInFormProps extends SignInFormHookProps {
  onSignUp: () => void;
  onForgotPassword: () => void;
}

export const SignInForm: FC<SignInFormProps> = ({ onSignUp, onForgotPassword, onSignIn }) => {
  const t = useTranslations('common.auth.signIn');
  const { cnRoot, cnForgotPass, cnCreateAccount } = getClasses();

  const { formId, control, isSubmitAvailable, isLoading, onSubmit } = useSignInForm({ onSignIn });

  return (
    <form id={formId} onSubmit={onSubmit} className={cnRoot}>
      <InputTextField
        control={control}
        name="email"
        label={t('identifierLabel')}
        placeholder={t('identifierPlaceholder')}
        autoComplete="off"
      />
      <InputPasswordField
        control={control}
        name="password"
        label={t('passwordLabel')}
        autoComplete="current-password"
      />

      <div className={cnForgotPass}>
        <Button size="s" variant="link" onClick={onForgotPassword}>
          {t('forgotPassword')}
        </Button>
      </div>

      <Button variant="primary" type="submit" disabled={!isSubmitAvailable} isLoading={isLoading}>
        {t('submit')}
      </Button>

      <span className={cnCreateAccount}>
        {t('newToBerth')}{' '}
        <Button size="s" variant="link" onClick={onSignUp}>
          {t('createAccount')}
        </Button>
      </span>
    </form>
  );
};
