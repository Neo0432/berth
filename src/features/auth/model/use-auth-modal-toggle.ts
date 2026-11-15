import { createPanelId, useModalPanel } from '@shared/lib/modal-panel';

export type AuthModalRoute = 'sign-in' | 'sign-up' | 'email-confirm' | 'forgot-password';

const AUTH_MODAL = createPanelId('AUTH_MODAL');

export const useAuthModal = () => useModalPanel<AuthModalRoute>(AUTH_MODAL());
