import { SvgClose } from '@shared/assets/icons/components/common';
import { renderWithProviders, screen } from '@shared/test';

import { IconButton } from './icon-button';

describe('IconButton', () => {
  it('получает имя из aria-label и вызывает onClick', async () => {
    const onClick = jest.fn();
    const { user } = renderWithProviders(
      <IconButton aria-label="Close" onClick={onClick}>
        <SvgClose />
      </IconButton>,
    );

    await user.click(screen.getByRole('button', { name: 'Close' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('блокирует нажатие во время загрузки', async () => {
    const onClick = jest.fn();
    const { user } = renderWithProviders(
      <IconButton aria-label="Close" isLoading onClick={onClick}>
        <SvgClose />
      </IconButton>,
    );

    const button = screen.getByRole('button', { name: 'Close' });

    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');

    await user.click(button);

    expect(onClick).not.toHaveBeenCalled();
  });

  it('рендерится ссылкой при as="a"', () => {
    renderWithProviders(
      <IconButton as="a" href="/projects" aria-label="To projects">
        <SvgClose />
      </IconButton>,
    );

    expect(screen.getByRole('link', { name: 'To projects' })).toHaveAttribute('href', '/projects');
  });
});
