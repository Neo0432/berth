import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { SvgClose } from '@shared/assets/icons/components/common';

import { ICON_BUTTON_SIZES, ICON_BUTTON_VARIANTS, IconButton } from './icon-button';

const meta = {
  title: 'Shared/IconButton',
  component: IconButton,
  args: {
    children: <SvgClose />,
    variant: 'ghost',
    size: 'm',
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ICON_BUTTON_VARIANTS },
    size: { control: 'inline-radio', options: ICON_BUTTON_SIZES },
  },
} satisfies Meta<typeof IconButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ghost: Story = {};

export const Outline: Story = { args: { variant: 'outline' } };

export const Small: Story = { args: { size: 's' } };

export const Loading: Story = { args: { isLoading: true } };

export const Disabled: Story = { args: { disabled: true } };

export const AsLink: Story = {
  args: { as: 'a', href: 'https://example.com', 'aria-label': 'Open repository' },
};
