import { useTranslations } from 'next-intl';
import type { FC } from 'react';

import { Button } from '../button';
import { ModalDefault } from '../modal-default';
import type { ModalRootProps } from '../modal-default/ui/modal-root/modal-root';

import { MODAL_CONFIRM_VARIANTS, type ModalConfirmVariants } from './model/types';

export type ModalConfirmProps = Omit<ModalRootProps, 'children'> & {
  variant?: ModalConfirmVariants;
  confirmLabel?: string;
  confirmDisabled?: boolean;
  cancelLabel?: string;
  isConfirming?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export const ModalConfirm: FC<ModalConfirmProps> = ({
  variant = 'positive',
  size = 'm',
  onConfirm,
  onCancel,
  confirmLabel,
  confirmDisabled = false,
  cancelLabel,
  isConfirming = false,
  hasCloseButton = false,
  ...props
}) => {
  const t = useTranslations('common.actions');

  return (
    <ModalDefault {...props} size={size} hasCloseButton={hasCloseButton}>
      <ModalDefault.Footer>
        <Button variant="outline" size="m" onClick={onCancel} isLoading={isConfirming}>
          {cancelLabel ?? t('cancel')}
        </Button>
        <Button
          variant={variant === MODAL_CONFIRM_VARIANTS.positive ? 'primary' : 'destructive'}
          size="m"
          onClick={onConfirm}
          disabled={isConfirming || confirmDisabled}
          isLoading={isConfirming}
        >
          {confirmLabel ?? t('confirm')}
        </Button>
      </ModalDefault.Footer>
    </ModalDefault>
  );
};
