import { useForm } from 'react-hook-form';

import { renderWithProviders, screen } from '@shared/test';

import { InputPasswordField } from './input-password-field';

const PasswordForm = ({
  disabled,
  onSubmit,
}: {
  disabled?: boolean;
  onSubmit?: (values: { password: string }) => void;
}) => {
  const { control, handleSubmit } = useForm({ defaultValues: { password: '' } });

  return (
    <form onSubmit={handleSubmit((values) => onSubmit?.(values))}>
      <InputPasswordField control={control} name="password" label="Password" disabled={disabled} />
      <button type="submit">Submit</button>
    </form>
  );
};

describe('InputPasswordField', () => {
  it('скрывает пароль и показывает его по кнопке', async () => {
    const { user } = renderWithProviders(<PasswordForm />);

    const input = screen.getByLabelText('Password');
    const toggle = screen.getByRole('button', { name: 'Show password' });

    expect(input).toHaveAttribute('type', 'password');
    expect(toggle).toHaveAttribute('aria-pressed', 'false');

    await user.click(toggle);

    expect(input).toHaveAttribute('type', 'text');
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
  });

  it('отдаёт введённое значение в форму', async () => {
    const onSubmit = jest.fn();
    const { user } = renderWithProviders(<PasswordForm onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText('Password'), 'correct-horse');
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    expect(onSubmit).toHaveBeenCalledWith({ password: 'correct-horse' });
  });

  it('блокирует поле и кнопку вместе', () => {
    renderWithProviders(<PasswordForm disabled />);

    expect(screen.getByLabelText('Password')).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Show password' })).toBeDisabled();
  });
});
