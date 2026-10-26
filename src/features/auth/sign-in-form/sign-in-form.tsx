import type { FC } from 'react';

import { Button } from '@shared/ui';
import { InputPasswordField } from '@shared/ui/inputs/input-password-field';
import { InputTextField } from '@shared/ui/inputs/input-text-field';

import { useSignInForm } from './model/use-sign-in-form';
import { getClasses } from './styles/get-classes';

interface SignInFormProps {
  onSignUp: () => void;
  onForgotPassword: () => void;
}

export const SignInForm: FC<SignInFormProps> = ({ onSignUp, onForgotPassword }) => {
  const { cnRoot, cnForgotPass, cnCreateAccount } = getClasses();

  const { formId, control, isSubmitAvailable, isLoading, onSubmit } = useSignInForm();

  return (
    <form id={formId} onSubmit={onSubmit} className={cnRoot}>
      <InputTextField
        control={control}
        name="email"
        label="Email or username"
        placeholder="name@example.com or username"
        autoComplete="off"
      />
      <InputPasswordField
        control={control}
        name="password"
        label="Password"
        placeholder="At least 10 characters"
        autoComplete="off"
      />

      <div className={cnForgotPass}>
        <Button size="s" variant="link" onClick={onForgotPassword}>
          Forgot password?
        </Button>
      </div>

      <Button variant="primary" type="submit" disabled={!isSubmitAvailable} isLoading={isLoading}>
        Log In
      </Button>

      <span className={cnCreateAccount}>
        New to Berth?{' '}
        <Button size="s" variant="link" onClick={onSignUp}>
          Create an Account
        </Button>
      </span>
    </form>
  );
};
