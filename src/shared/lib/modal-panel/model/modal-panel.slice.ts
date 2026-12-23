import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { PanelKey } from '../lib/panel-id';

interface OpenPanel {
  /** The step the panel is on; '' when it has no steps. */
  route: string;
}

/** Only open panels are stored: closing one removes it. */
interface ModalPanelState {
  panels: Partial<Record<PanelKey, OpenPanel>>;
}

const initialState: ModalPanelState = {
  panels: {},
};

export const modalPanelSlice = createSlice({
  name: 'modalPanel',
  initialState,
  reducers: {
    opened: (state, { payload }: PayloadAction<{ key: PanelKey; route: string }>) => {
      state.panels[payload.key] = { route: payload.route };
    },
    closed: (state, { payload }: PayloadAction<{ key: PanelKey }>) => {
      delete state.panels[payload.key];
    },
  },
  selectors: {
    selectOpenPanel: (state, key: PanelKey) => state.panels[key],
  },
});

export const { opened, closed } = modalPanelSlice.actions;
export const { selectOpenPanel } = modalPanelSlice.selectors;
