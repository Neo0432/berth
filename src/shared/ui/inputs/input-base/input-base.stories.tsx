import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { InputBase, INPUT_VARIANTS } from './input-base';

const meta = {
  title: 'Shared/Input',
  component: InputBase,
  args: {
    label: 'Label',
    placeholder: 'e.g. Recipe app with offline-first sync…',
    notifyBefore: '5–80 characters',
    variant: 'default',
  },
  argTypes: {
    variant: { control: 'inline-radio', options: INPUT_VARIANTS },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof InputBase>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Filled: Story = { args: { defaultValue: 'Recipe app with offline-first sync' } };

export const WithError: Story = {
  args: { defaultValue: 'Recipe app with offline-first sync', errorText: 'Use 5–80 characters.' },
};

export const Disabled: Story = { args: { disabled: true } };

export const Email: Story = {
  args: { type: 'email', placeholder: 'name@example.com', defaultValue: 'maya.k@gmail.com' },
};

export const Password: Story = {
  args: { type: 'password', placeholder: 'At least 10 characters', notifyBefore: 'At least 10 characters.' },
};

export const Url: Story = { args: { type: 'url', placeholder: 'https://github.com/…' } };

export const Search: Story = {
  args: {
    type: 'search',
    variant: 'filled',
    hasClear: true,
    placeholder: "Search by title, stack, or what they're building",
    defaultValue: 'react native',
  },
};
