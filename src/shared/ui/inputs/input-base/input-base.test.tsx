import { useForm } from 'react-hook-form';

import { renderWithProviders, screen } from '@shared/test';

import { InputBase } from './input-base';

describe('Input', () => {
  it('связывает подпись и подсказку с полем', () => {
    renderWithProviders(<InputBase label="Title" notifyBefore="5–80 characters" />);

    expect(screen.getByRole('textbox', { name: 'Title' })).toHaveAccessibleDescription('5–80 characters');
  });

  it('показывает ошибку вместо подсказки и помечает поле невалидным', () => {
    renderWithProviders(<InputBase label="Title" notifyBefore="5–80 characters" errorText="Use 5–80 characters." />);

    const input = screen.getByRole('textbox', { name: 'Title' });

    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Use 5–80 characters.');
  });

  it('не даёт очищать заблокированное поле', () => {
    renderWithProviders(<InputBase label="Search" hasClear defaultValue="react" disabled />);

    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();
  });

  it('очищает значение, сообщает onChange и возвращает фокус в поле', async () => {
    const onChange = jest.fn();
    const onClear = jest.fn();
    const { user } = renderWithProviders(
      <InputBase label="Search" hasClear defaultValue="react native" onChange={onChange} onClear={onClear} />,
    );

    await user.click(screen.getByRole('button', { name: 'Clear' }));

    const input = screen.getByRole('textbox', { name: 'Search' });

    expect(input).toHaveValue('');
    expect(input).toHaveFocus();
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onClear).toHaveBeenCalledTimes(1);
  });

  it('очистка доходит до react-hook-form через register', async () => {
    const onSubmit = jest.fn();

    const SearchForm = () => {
      const { register, handleSubmit } = useForm({ defaultValues: { query: 'react native' } });

      return (
        <form onSubmit={handleSubmit(onSubmit)}>
          <InputBase label="Search" hasClear {...register('query')} />
          <button type="submit">Submit</button>
        </form>
      );
    };

    const { user } = renderWithProviders(<SearchForm />);

    await user.click(screen.getByRole('button', { name: 'Clear' }));
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    expect(onSubmit).toHaveBeenCalledWith({ query: '' }, expect.anything());
  });
});
