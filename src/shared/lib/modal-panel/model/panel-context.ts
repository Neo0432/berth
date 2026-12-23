import { createContext } from 'react';

import type { PanelId } from '../lib/panel-id';

/** Set by createModalPanel, so hooks inside the panel find it without an explicit id. */
export const PanelContext = createContext<PanelId | null>(null);
