import { http, HttpResponse } from 'msw';

import { ENV } from '@shared/config';
import { appToast } from '@shared/lib/toaster';
import { renderWithProviders, screen, server, waitFor } from '@shared/test';

import { defaultValues, resolver } from './lib/form-resolver';
import { SignUpForm } from './sign-up-form';

jest.mock('@shared/lib/toaster', () => ({ appToast: jest.fn() }));

describe('SignUpForm', () => {
  const validValues = { email: 'neo@example.com', username: 'neo123', password: 'Test-password-123', terms: true };

  it('validates terms as a Zod schema and requires consent', async () => {
    const options = { fields: {}, shouldUseNativeValidation: false };
    const unchecked = await resolver({ ...validValues, terms: defaultValues.terms }, undefined, options);
    expect(unchecked.errors).toHaveProperty('terms.message', 'Accept Terms of Service and Privacy Policy');
    const checked = await resolver(validValues, undefined, options);
    expect(checked.errors).toEqual({});
  });

  it('shows an error toast when the registration request fails', async () => {
    server.use(
      http.post(`${ENV.apiBaseUrl}/auth/register`, () =>
        HttpResponse.json({ code: 'server_error', message: 'Unavailable' }, { status: 503 }),
      ),
    );
    const log = jest.spyOn(console, 'error').mockImplementation(() => undefined);

    try {
      const { user } = renderWithProviders(<SignUpForm onSignIn={() => undefined} />);
      await user.type(screen.getByLabelText('Email'), validValues.email);
      await user.type(screen.getByLabelText('Username'), validValues.username);
      await user.type(screen.getByLabelText('Password'), validValues.password);
      await user.click(screen.getByRole('checkbox'));
      const submit = screen.getByRole('button', { name: 'Create Account' });
      await waitFor(() => expect(submit).toBeEnabled());
      await user.click(submit);
      await waitFor(() =>
        expect(appToast).toHaveBeenCalledWith({
          status: 'error',
          description: 'Something went wrong. Please, try again later',
        }),
      );
    } finally {
      log.mockRestore();
    }
  });
});
