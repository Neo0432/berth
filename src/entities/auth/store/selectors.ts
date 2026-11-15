import { createSelector } from 'reselect';

export const selectRegistrationEmail = createSelector(
  [(state: RootState) => state.auth],
  (authStore) => authStore.registrationEmail,
);

export const selectResendAvailableAt = createSelector(
  [(state: RootState) => state.auth],
  (authStore) => authStore.resendAvailableAt,
);
