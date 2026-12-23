import type { FC } from 'react';

import { SvgArrowLeft } from '@shared/assets/icons/components/common';
import { Button } from '@shared/ui';
import { InputTextField } from '@shared/ui/inputs/input-text-field';

import { useForgotPasswordForm } from './model/use-forgot-password-form';
import { getClasses } from './styles/get-classes';

export interface ForgotPasswordFormProps {
  onBackToSignIn: () => void;
}

export const ForgotPasswordForm: FC<ForgotPasswordFormProps> = ({ onBackToSignIn }) => {
  const { cnRoot, cnBackToSignIn } = getClasses();

  const { control, formId, isSubmitAvailable, isLoading, onSubmit } = useForgotPasswordForm();
  return (
    <form className={cnRoot} id={formId} onSubmit={onSubmit}>
      <InputTextField control={control} name="email" type="email" label="Email" placeholder="name@example.com" />

      <Button variant="primary" type="submit" disabled={!isSubmitAvailable} isLoading={isLoading}>
        Send Reset Link
      </Button>

      <span className={cnBackToSignIn}>
        <Button size="s" variant="link" onClick={onBackToSignIn} iconBefore={<SvgArrowLeft width={16} height={16} />}>
          Back to Log In
        </Button>
      </span>
    </form>
  );
};
