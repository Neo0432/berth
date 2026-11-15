import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  registrationEmail: string | null;
  resendAvailableAt: number | undefined;
}

const initialState: AuthState = { registrationEmail: null, resendAvailableAt: undefined };

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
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

export const { setRegistrationEmail, setResendAvailableAt } = authSlice.actions;
