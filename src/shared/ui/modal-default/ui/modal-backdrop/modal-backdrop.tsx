'use client';

import type { FC, PropsWithChildren } from 'react';

import { useLockBodyScroll } from '@shared/lib';

import { type HandleDialogStateActionsProps, useHandleDialogStateActions } from './lib/use-handle-dialog-state-actions';
import { getClasses } from './styles/get-classes';

export interface ModalBackdropProps extends PropsWithChildren, HandleDialogStateActionsProps {
  className?: string;
  labelledBy?: string;
  describedBy?: string;
}

export const ModalBackdrop: FC<ModalBackdropProps> = ({
  className,
  isOpen,
  onClose,
  labelledBy,
  describedBy,
  children,
}) => {
  const { cnRoot } = getClasses({ className });

  const { ref: dialogRef, handleCancel, handleClick } = useHandleDialogStateActions({ isOpen, onClose });
  useLockBodyScroll(isOpen);

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      className={cnRoot}
      ref={dialogRef}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      onCancel={handleCancel}
      onClose={onClose}
      onClick={handleClick}
    >
      {children}
    </dialog>
  );
};
