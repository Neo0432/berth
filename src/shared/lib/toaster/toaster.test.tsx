import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { toast } from 'react-toastify';

import common from '@shared/i18n/locales/en/common.json';

import { ToastContainer } from './ui/toast-container/toast-container';
import { appToast, dismissAppToast } from './app-toast';

const renderToaster = () =>
  render(
    <NextIntlClientProvider locale="en" messages={{ common }}>
      <ToastContainer />
    </NextIntlClientProvider>,
  );

afterEach(() => {
  toast.dismiss();
  toast.clearWaitingQueue();
});

describe('appToast', () => {
  it('renders an accessible notification and dismisses it with its close button', async () => {
    renderToaster();
    const onClose = jest.fn();
    act(() => {
      appToast({ description: 'Application sent.', onClose }, { autoClose: false });
    });
    expect(await screen.findByRole('status')).toHaveTextContent('Application sent.');
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss notification' }));
    expect(onClose).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole('status')).not.toBeInTheDocument());
  });

  it('deduplicates by toastId and supports programmatic dismissal', async () => {
    renderToaster();
    const onClose = jest.fn();
    act(() => {
      appToast(
        { status: 'error', description: 'Couldn’t save.', onClose },
        { toastId: 'save-error', autoClose: false },
      );
      appToast({ status: 'error', description: 'Couldn’t save.' }, { toastId: 'save-error', autoClose: false });
    });
    expect(await screen.findAllByRole('alert')).toHaveLength(1);
    act(() => {
      dismissAppToast('save-error');
    });
    await waitFor(() => expect(onClose).toHaveBeenCalledTimes(1));
  });

  it('passes the close callback to the action slot', async () => {
    renderToaster();
    const onAction = jest.fn();
    act(() => {
      appToast(
        {
          description: 'Draft saved.',
          actionSlot: ({ className, onClose }) => (
            <button
              type="button"
              className={className}
              onClick={() => {
                onAction();
                onClose();
              }}
            >
              View
            </button>
          ),
        },
        { autoClose: false },
      );
    });
    fireEvent.click(await screen.findByRole('button', { name: 'View' }));
    expect(onAction).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole('status')).not.toBeInTheDocument());
  });
});
