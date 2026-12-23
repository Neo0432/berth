import { useForm } from 'react-hook-form';

import { renderWithProviders, screen } from '@shared/test';

import { Checkbox } from './checkbox';
import { CheckboxArrayField } from './checkbox-array-field';
import { CheckboxField } from './checkbox-field';

const ROLES = ['frontend', 'backend', 'design'];

const TermsForm = ({ onSubmit }: { onSubmit: (values: { terms: boolean }) => void }) => {
  const { control, handleSubmit } = useForm({ defaultValues: { terms: false } });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <CheckboxField control={control} name="terms" label="Accept terms" />
      <button type="submit">Submit</button>
    </form>
  );
};

const RolesForm = ({
  defaultRoles,
  onSubmit,
}: {
  defaultRoles: string[];
  onSubmit?: (values: { roles: string[] }) => void;
}) => {
  const { control, handleSubmit } = useForm({ defaultValues: { roles: defaultRoles } });

  return (
    <form onSubmit={handleSubmit((values) => onSubmit?.(values))}>
      <CheckboxArrayField control={control} name="roles" value={ROLES} label="All roles" />
      {ROLES.map((role) => (
        <CheckboxArrayField key={role} control={control} name="roles" value={role} label={role} />
      ))}
      <button type="submit">Submit</button>
    </form>
  );
};

describe('Checkbox', () => {
  it('переключается по клику на подпись', async () => {
    const { user } = renderWithProviders(<Checkbox label="Remember me" />);

    const checkbox = screen.getByRole('checkbox', { name: 'Remember me' });

    await user.click(screen.getByText('Remember me'));

    expect(checkbox).toBeChecked();
  });

  it('выставляет indeterminate как DOM-свойство', () => {
    renderWithProviders(<Checkbox label="All roles" isIndeterminate />);

    expect(screen.getByRole('checkbox', { name: 'All roles' })).toHaveProperty('indeterminate', true);
  });

  it('не переключается, когда выключен', async () => {
    const { user } = renderWithProviders(<Checkbox label="Remember me" disabled />);

    const checkbox = screen.getByRole('checkbox', { name: 'Remember me' });

    await user.click(checkbox);

    expect(checkbox).toBeDisabled();
    expect(checkbox).not.toBeChecked();
  });
});

describe('CheckboxField', () => {
  it('отдаёт в форму boolean', async () => {
    const onSubmit = jest.fn();
    const { user } = renderWithProviders(<TermsForm onSubmit={onSubmit} />);

    await user.click(screen.getByRole('checkbox', { name: 'Accept terms' }));
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    expect(onSubmit).toHaveBeenCalledWith({ terms: true }, expect.anything());
  });
});

describe('CheckboxArrayField', () => {
  it('добавляет и убирает своё значение из массива', async () => {
    const onSubmit = jest.fn();
    const { user } = renderWithProviders(<RolesForm defaultRoles={['frontend']} onSubmit={onSubmit} />);

    await user.click(screen.getByRole('checkbox', { name: 'frontend' }));
    await user.click(screen.getByRole('checkbox', { name: 'design' }));
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    expect(onSubmit).toHaveBeenCalledWith({ roles: ['design'] });
  });

  it('«выбрать все» неполный при части значений и отмечает остальные', async () => {
    const { user } = renderWithProviders(<RolesForm defaultRoles={['frontend']} />);

    const selectAll = screen.getByRole('checkbox', { name: 'All roles' });

    expect(selectAll).not.toBeChecked();
    expect(selectAll).toHaveProperty('indeterminate', true);

    await user.click(selectAll);

    expect(selectAll).toBeChecked();
    expect(selectAll).toHaveProperty('indeterminate', false);
    ROLES.forEach((role) => expect(screen.getByRole('checkbox', { name: role })).toBeChecked());

    await user.click(selectAll);

    ROLES.forEach((role) => expect(screen.getByRole('checkbox', { name: role })).not.toBeChecked());
  });
});
