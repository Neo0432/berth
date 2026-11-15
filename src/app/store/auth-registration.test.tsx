import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { Provider } from 'react-redux';

import { AuthWidget } from '@widgets/auth';

import { useAuthModal } from '@features/auth';

import { selectRegistrationEmail, setRegistrationEmail } from '@entities/auth';

import { ENV } from '@shared/config';
import { act, renderWithProviders, screen, server, waitFor } from '@shared/test';

import { makeStore } from './make-store';

const OpenRegistrationButton = () => {
  const { open } = useAuthModal();
  return <button onClick={() => open('sign-up')}>Open registration</button>;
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

it('stores the registered email and shows it masked in the confirmation modal', async () => {
  server.use(
    http.post(`${ENV.apiBaseUrl}/auth/register`, () => HttpResponse.json({ status: 'accepted' }, { status: 202 })),
  );
  const store = makeStore();
  const { user } = renderWithProviders(
    <Provider store={store}>
      <OpenRegistrationButton />
      <AuthWidget />
    </Provider>,
  );

  await user.click(screen.getByRole('button', { name: 'Open registration' }));
  await user.type(screen.getByLabelText('Email'), 'neo@example.com');
  await user.type(screen.getByLabelText('Username'), 'neo123');
  await user.type(screen.getByLabelText('Password'), 'Test-password-123');
  await user.click(screen.getByRole('checkbox'));
  const submit = screen.getByRole('button', { name: 'Create Account' });
  await waitFor(() => expect(submit).toBeEnabled());
  await user.click(submit);

  expect(await screen.findByRole('dialog', { name: 'Confirm Your Email First' })).toHaveAccessibleDescription(
    'You can browse freely, but posting and applying need a confirmed email. We sent a link to n•••@example.com.',
  );
  expect(selectRegistrationEmail(store.getState())).toBe('neo@example.com');
});

const OpenConfirmationButton = () => {
  const { open } = useAuthModal();
  return <button onClick={() => open('email-confirm')}>Open confirmation</button>;
};

it('keeps resend disabled until the cooldown expires, even after reopening the modal', async () => {
  jest.useFakeTimers();

  try {
    server.use(
      http.post(`${ENV.apiBaseUrl}/auth/email-verification/resend`, () =>
        HttpResponse.json({ status: 'accepted' }, { status: 202 }),
      ),
    );
    const store = makeStore();
    store.dispatch(setRegistrationEmail('neo@example.com'));
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    renderWithProviders(
      <Provider store={store}>
        <OpenConfirmationButton />
        <AuthWidget />
      </Provider>,
    );

    await user.click(screen.getByRole('button', { name: 'Open confirmation' }));
    await user.click(screen.getByRole('button', { name: 'Resend Email' }));
    expect(await screen.findByRole('button', { name: 'Resend Email (60s)' })).toBeDisabled();

    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    await act(() => jest.advanceTimersByTimeAsync(12_000));
    await user.click(screen.getByRole('button', { name: 'Open confirmation' }));
    expect(await screen.findByRole('button', { name: 'Resend Email (48s)' })).toBeDisabled();

    await act(() => jest.advanceTimersByTimeAsync(48_000));
    expect(screen.getByRole('button', { name: 'Resend Email' })).toBeEnabled();
  } finally {
    jest.useRealTimers();
  }
});
