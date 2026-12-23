/**
 * Identifies a modal panel. `genericId` tells instances of the same panel apart,
 * e.g. the "remove card" modal of each card in a list.
 */
export interface PanelId {
  id: string;
  genericId?: string;
}

export type PanelKey = string;

/** `const REMOVE_CARD = createPanelId('REMOVE_CARD')` → `REMOVE_CARD()` or `REMOVE_CARD(cardId)`. */
export const createPanelId =
  (id: string) =>
  (genericId?: string): PanelId =>
    genericId ? { id, genericId } : { id };

export const getPanelKey = ({ id, genericId }: PanelId): PanelKey => (genericId ? `${id}::${genericId}` : id);
