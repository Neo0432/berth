import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useForm } from 'react-hook-form';

import { Checkbox } from './checkbox';
import { CheckboxArrayField } from './checkbox-array-field';
import { CheckboxSkeleton } from './checkbox-skeleton';

const ROLES = [
  { label: 'Frontend', value: 'frontend' },
  { label: 'Backend', value: 'backend' },
  { label: 'Design', value: 'design' },
];

const meta = {
  title: 'Shared/Checkbox',
  component: Checkbox,
  args: {
    label: 'Checkbox label',
  },
} satisfies Meta<typeof Checkbox>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Checked: Story = { args: { defaultChecked: true } };

export const Indeterminate: Story = { args: { isIndeterminate: true } };

export const Invalid: Story = { args: { isInvalid: true } };

export const Disabled: Story = { args: { disabled: true } };

export const DisabledChecked: Story = { args: { disabled: true, defaultChecked: true } };

export const MultilineLabel: Story = {
  args: { label: 'I agree to the Terms of Use and the Privacy Policy, and to the Community Guidelines' },
  decorators: [
    (Story) => (
      <div style={{ width: 280 }}>
        <Story />
      </div>
    ),
  ],
};

export const AllStates: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, max-content)', gap: '16px 32px' }}>
      <Checkbox {...args} />
      <Checkbox {...args} disabled />
      <Checkbox {...args} defaultChecked />
      <Checkbox {...args} defaultChecked disabled />
      <Checkbox {...args} isIndeterminate />
      <Checkbox {...args} isIndeterminate disabled />
    </div>
  ),
};

export const SelectAll: Story = {
  render: function Render() {
    const { control } = useForm({ defaultValues: { roles: ['frontend'] } });

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <CheckboxArrayField control={control} name="roles" value={ROLES.map(({ value }) => value)} label="All roles" />
        {ROLES.map(({ label, value }) => (
          <CheckboxArrayField key={value} control={control} name="roles" value={value} label={label} />
        ))}
      </div>
    );
  },
};

export const Skeleton: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <CheckboxSkeleton />
      <CheckboxSkeleton />
      <CheckboxSkeleton hasLabel={false} />
    </div>
  ),
};
