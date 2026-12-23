import { type MouseEvent, type SyntheticEvent, useEffect, useRef } from 'react';

export interface HandleDialogStateActionsProps {
  isOpen: boolean;
  onClose: () => void;
}

export const useHandleDialogStateActions = ({ isOpen, onClose }: HandleDialogStateActionsProps) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;

    if (!dialog) {
      return;
    }

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Esc: the browser wants to close the dialog itself. Stop it and ask the parent instead.
  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    if (isOpen) {
      onClose();
    }
  };

  // A click on ::backdrop lands on the <dialog> itself, a click on the content has another target.
  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget && isOpen) {
      onClose();
    }
  };

  return {
    ref,
    handleCancel,
    handleClick,
  };
};
