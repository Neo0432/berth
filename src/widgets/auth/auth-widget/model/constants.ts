import type { AuthModalRoute } from '@features/auth';

interface ModalLabelsResponse {
  title: string;
  description?: string;
}

export const MODAL_LABLES: Record<AuthModalRoute, ModalLabelsResponse> = {
  'sign-in': {
    title: 'Log In to Berth',
  },
  'sign-up': {
    title: 'Create Your Account',
    description: 'Post projects, join teams, keep a record of what you ship.',
  },
  'forgot-password': {
    title: 'Reset Your Password',
    description: 'Enter the email you signed up with. The link works for 1 hour.',
  },
};
