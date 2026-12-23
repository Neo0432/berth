export const closeAfterAction = (action: () => void, onClose: () => void, disabled = false) => {
  return () => {
    action();
    if (!disabled) {
      onClose();
    }
  };
};
