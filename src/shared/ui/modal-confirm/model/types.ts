export const MODAL_CONFIRM_VARIANTS = {
  positive: 'positive',
  negative: 'negative',
} as const;

export type ModalConfirmVariants = (typeof MODAL_CONFIRM_VARIANTS)[keyof typeof MODAL_CONFIRM_VARIANTS];
