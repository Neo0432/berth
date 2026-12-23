import { createSelector } from 'reselect';

export const selectAuthStore = createSelector([(state: RootState) => state.auth], (authStore) => ({ ...authStore }));

export const selectIsAuthorized = createSelector([selectAuthStore], (authStore) => authStore.isAuthorized);

export const selectRegistrationEmail = createSelector([selectAuthStore], (authStore) => authStore.registrationEmail);

export const selectResendAvailableAt = createSelector([selectAuthStore], (authStore) => authStore.resendAvailableAt);
