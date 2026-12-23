import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { UserState } from './types';

const initialState: UserState = {
  locale: 'en',
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<UserState>) => {
      state.locale = action.payload.locale;
    },
  },
});

export const { setUser } = userSlice.actions;
