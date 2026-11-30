import { http, HttpResponse } from 'msw';
import { NextIntlClientProvider } from 'next-intl';
import { Provider } from 'react-redux';

import { AuthWidget } from '@widgets/auth';

import { useAuthModal } from '@features/auth';

import { ENV } from '@shared/config';
import enCommon from '@shared/i18n/locales/en/common.json';
import enValidation from '@shared/i18n/locales/en/validation.json';
import ruCommon from '@shared/i18n/locales/ru/common.json';
import ruValidation from '@shared/i18n/locales/ru/validation.json';
import { appToast } from '@shared/lib/toaster';
import { renderWithProviders, screen, server, waitFor } from '@shared/test';

import { makeStore } from './make-store';

jest.mock('@shared/lib/toaster', () => ({ appToast: jest.fn() }));

const OpenSignInButton = () => {
  const { open } = useAuthModal();
  return <button onClick={() => open('sign-in')}>Open sign in</button>;
};

beforeAll(() => {
  Object.assign(HTMLDialogElement.prototype, {
    showModal(this: HTMLDialogElement) {
      this.open = true;
    },
    close(this: HTMLDialogElement) {
      this.open = false;
    },
  });
});

describe.each([
  { locale: 'en' as const, messages: { common: enCommon, validation: enValidation } },
  { locale: 'ru' as const, messages: { common: ruCommon, validation: ruValidation } },
])('sign-in ($locale)', ({ locale, messages }) => {
  it.each([200, 401])('handles HTTP %i with a localized toast and closes only on success', async (status) => {
    server.use(
      http.post(`${ENV.apiBaseUrl}/auth/login`, () =>
        HttpResponse.json(status === 200 ? { locale } : { code: 'invalid_credentials' }, { status }),
      ),
    );
    const log = jest.spyOn(console, 'error').mockImplementation(() => undefined);

    try {
      const { user } = renderWithProviders(
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Provider store={makeStore()}>
            <OpenSignInButton />
            <AuthWidget />
          </Provider>
        </NextIntlClientProvider>,
      );
      await user.click(screen.getByRole('button', { name: 'Open sign in' }));
      expect(screen.getByRole('dialog', { name: messages.common.auth.modals.signIn.title })).toBeInTheDocument();
      await user.type(screen.getByLabelText(messages.common.auth.signIn.identifierLabel), 'neo123');
      await user.type(screen.getByLabelText(messages.common.auth.signIn.passwordLabel), ' password with spaces ');
      const submit = screen.getByRole('button', { name: messages.common.auth.signIn.submit });
      await waitFor(() => expect(submit).toBeEnabled());
      await user.click(submit);

      await waitFor(() =>
        expect(appToast).toHaveBeenCalledWith({
          status: status === 200 ? 'success' : 'error',
          description:
            status === 200 ? messages.common.notifications.signedIn : messages.common.notifications.requestFailed,
        }),
      );
      await waitFor(() => expect(Boolean(screen.queryByRole('dialog'))).toBe(status !== 200));
    } finally {
      log.mockRestore();
    }
  });
});
