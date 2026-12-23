import { combineSlices, configureStore } from '@reduxjs/toolkit';

import { authSlice } from '@entities/auth';
import { userSlice } from '@entities/user';

import { berthApiCore } from '@shared/api/berth-api';
import { modalPanelSlice } from '@shared/lib/modal-panel';

const rootReducer = combineSlices(berthApiCore, modalPanelSlice, authSlice, userSlice);

/**
 * A factory, not a singleton: on the server module scope is shared by every
 * request, so one store there would leak one user's data into another's page.
 * Tests and Storybook get a fresh store the same way.
 */
export const makeStore = () =>
  configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(berthApiCore.middleware),
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = AppStore['dispatch'];
