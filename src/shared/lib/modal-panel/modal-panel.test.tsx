import { renderWithProviders, screen } from '@shared/test';

import { createModalPanel, createPanelId, useModalPanel } from './index';

const REMOVE_CARD = createPanelId('REMOVE_CARD');

type RemoveCardRoute = 'remove' | 'remove/success';

const RemoveCardPanel = createModalPanel({
  panelId: REMOVE_CARD(),
  Component: () => {
    const { isOpen, open, close } = useModalPanel<RemoveCardRoute>();

    if (!isOpen()) {
      return null;
    }

    return (
      <div role="dialog" aria-label="Remove card">
        {isOpen('remove/success') ? <p>Removed</p> : <button onClick={() => open('remove/success')}>Remove</button>}
        <button onClick={close}>Close</button>
      </div>
    );
  },
});

const Trigger = ({ cardId }: { cardId?: string }) => {
  const { open } = useModalPanel<RemoveCardRoute>(REMOVE_CARD(cardId));

  return <button onClick={() => open('remove')}>Open</button>;
};

describe('modal-panel', () => {
  it('открывает панель из другого компонента и проходит её шаги', async () => {
    const { user } = renderWithProviders(
      <>
        <Trigger />
        <RemoveCardPanel />
      </>,
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Open' }));
    await user.click(screen.getByRole('button', { name: 'Remove' }));

    expect(screen.getByText('Removed')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Close' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('держит экземпляры с разным genericId отдельно', async () => {
    const { user } = renderWithProviders(
      <>
        <Trigger cardId="card-1" />
        <RemoveCardPanel panelId={REMOVE_CARD('card-1')} />
        <RemoveCardPanel panelId={REMOVE_CARD('card-2')} />
      </>,
    );

    await user.click(screen.getByRole('button', { name: 'Open' }));

    expect(screen.getAllByRole('dialog')).toHaveLength(1);
  });

  it('закрывает панель, когда её компонент размонтирован', async () => {
    const page = (isPanelMounted: boolean) => (
      <>
        <Trigger />
        {isPanelMounted && <RemoveCardPanel />}
      </>
    );
    const { user, rerender } = renderWithProviders(page(true));

    await user.click(screen.getByRole('button', { name: 'Open' }));
    rerender(page(false));
    // The close is deferred by a microtask (see useCloseOnUnmount).
    await Promise.resolve();
    rerender(page(true));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
