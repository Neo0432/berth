import { LINKS } from '@shared/constants/links';
import { Button } from '@shared/ui';
import { CheckboxField } from '@shared/ui/checkbox';
import { InputPasswordField } from '@shared/ui/inputs/input-password-field';
import { InputTextField } from '@shared/ui/inputs/input-text-field';

import { type SignUpFormHookProps, useSignUpForm } from './model/use-sign-up-form';
import { getClasses } from './styles/get-classes';

interface SignUpFormProps extends SignUpFormHookProps {
  onSignIn: () => void;
}

export const SignUpForm = ({ onSignIn, onRegistration }: SignUpFormProps) => {
  const { cnRoot, cnCreateAccount } = getClasses();

  const { control, formId, usernameValue, isSubmitAvailable, isLoading, onSubmit } = useSignUpForm({ onRegistration });

  return (
    <form className={cnRoot} id={formId} onSubmit={onSubmit}>
      <InputTextField
        control={control}
        name="email"
        type="email"
        autoComplete="off"
        label="Email"
        placeholder="name@example.com"
      />
      <InputTextField
        control={control}
        name="username"
        label="Username"
        placeholder="Enter username"
        autoComplete="off"
        maxLength={30}
        notifyBefore={`Latin letters and digits, 3-30. Your public page: ${LINKS.berth}/u/${usernameValue}`}
        notifyAfter={`${usernameValue.length} / 30`}
      />
      <InputPasswordField
        control={control}
        name="password"
        label="Password"
        autoComplete="new-password webauthn"
        placeholder="At least 10 characters"
        notifyBefore="At least 10 characters. We check it against known data breaches."
      />

      <CheckboxField control={control} name="terms" label={'I agree to the Terms of Service and Privacy Policy'} />

      <Button variant="primary" type="submit" disabled={!isSubmitAvailable} isLoading={isLoading}>
        Create Account
      </Button>

      <span className={cnCreateAccount}>
        Already have an account?{' '}
        <Button size="s" variant="link" onClick={onSignIn}>
          Log In
        </Button>
      </span>
    </form>
  );
};
