import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { appToast, ToastContainer } from '@shared/lib/toaster';
import { Button } from '@shared/ui/button';

import { ToasterApp } from './toaster-app';

const meta = {
  title: 'Shared/ToasterApp',
  component: ToasterApp,
  args: {
    status: 'success',
    description: 'Application sent.',
    onClose: () => undefined,
    actionSlot: ({ className, onClose }) => (
      <button type="button" className={className} onClick={onClose}>
        View
      </button>
    ),
  },
  decorators: [
    (Story) => (
      <div style={{ width: 'min(420px, calc(100vw - 32px))' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ToasterApp>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {};
export const Error: Story = {
  args: { status: 'error', description: 'Couldn’t save. Check your connection and try again.' },
};
export const Info: Story = { args: { status: 'info', description: 'Draft saved.' } };
export const WithoutAction: Story = { args: { actionSlot: undefined } };
export const Interactive: Story = {
  render: ({ onClose: _onClose, ...args }) => (
    <>
      <Button onClick={() => appToast(args)}>Show notification</Button>
      <ToastContainer />
    </>
  ),
};
