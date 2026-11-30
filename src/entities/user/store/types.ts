import type { Locales } from '@shared/i18n';

export interface UserState {
  locale: Locales;
  email?: string;
  emailVerified?: boolean;
  displayName?: string | null;
  avatarUrl?: string | null;
  primaryRole?: string | null;
  timezone?: string | null;
  onboardingCompleted?: boolean;
  hasPassword?: boolean;
  globalRole?: string;
  createdAt?: string;
}
