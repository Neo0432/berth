import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { AuthState } from './types';

const initialState: AuthState = { registrationEmail: null, resendAvailableAt: undefined, isAuthorized: false };

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setIsAuthorized: (state, action: PayloadAction<boolean>) => {
      if (state.isAuthorized !== action.payload) {
        state.isAuthorized = action.payload;
      }
    },
    setRegistrationEmail: (state, action: PayloadAction<string>) => {
      if (state.registrationEmail !== action.payload) {
        state.resendAvailableAt = undefined;
      }
      state.registrationEmail = action.payload;
    },
    setResendAvailableAt: (state, { payload }: PayloadAction<{ email: string; availableAt: number | undefined }>) => {
      if (state.registrationEmail === payload.email) {
        state.resendAvailableAt = payload.availableAt;
      }
    },
  },
});

export const { setIsAuthorized, setRegistrationEmail, setResendAvailableAt } = authSlice.actions;
