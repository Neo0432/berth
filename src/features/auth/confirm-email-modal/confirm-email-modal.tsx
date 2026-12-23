import type { FC } from 'react';

import { selectRegistrationEmail } from '@entities/auth';

import { makeMaskedEmail } from '@shared/helpers/make-masked-email';
import { useAppSelector } from '@shared/lib/redux';
import { ModalConfirm, type ModalConfirmProps } from '@shared/ui/modal-confirm';

import { useConfirmEmailActions } from './model/use-confirm-email-actions';

type ConfirmEmailModalProps = Pick<ModalConfirmProps, 'isOpen' | 'onClose'>;

export const ConfirmEmailModal: FC<ConfirmEmailModalProps> = ({ isOpen, onClose }) => {
  const email = useAppSelector(selectRegistrationEmail);
  const maskedEmail = makeMaskedEmail(email);

  const { onConfirm, isLoading, canResend, remainingSeconds } = useConfirmEmailActions(email, isOpen);
  const confirmLabel = remainingSeconds > 0 ? `Resend Email (${remainingSeconds}s)` : 'Resend Email';

  const description =
    'You can browse freely, but posting and applying need a confirmed email.' +
    (maskedEmail ? ` We sent a link to ${maskedEmail}.` : '');

  return (
    <ModalConfirm
      isOpen={isOpen}
      onClose={onClose}
      title="Confirm Your Email First"
      description={description}
      onCancel={onClose}
      onConfirm={onConfirm}
      confirmLabel={confirmLabel}
      confirmDisabled={!canResend}
      isConfirming={isLoading}
    />
  );
};
