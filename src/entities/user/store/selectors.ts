import { createSelector } from 'reselect';

export const selectUser = createSelector([(state: RootState) => state.user], (userStore) => ({ ...userStore }));
