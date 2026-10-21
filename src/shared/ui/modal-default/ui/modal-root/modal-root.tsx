import { type FC, type PropsWithChildren, useId } from 'react';

import { SvgClose } from '@shared/assets/icons/components/common';
import { IconButton } from '@shared/ui/icon-button';

import type { ModalSize } from '../../model/types';
import { ModalBackdrop, type ModalBackdropProps } from '../modal-backdrop/modal-backdrop';

import { getClasses } from './styles/get-classes';

export interface ModalRootProps extends Pick<ModalBackdropProps, 'isOpen' | 'onClose'>, PropsWithChildren {
  className?: string;
  size?: ModalSize;
  title: string;
  description?: string;
  hasCloseButton?: boolean;
}

export const ModalRoot: FC<ModalRootProps> = ({
  className,
  size = 's',
  title,
  description,
  children,
  isOpen,
  onClose,
  hasCloseButton = true,
  ...backdropProps
}) => {
  const { cnRoot, cnHeader, cnTitleContainer, cnTitle, cnDescription } = getClasses({ className, size });

  const titleId = useId();
  const descriptionId = useId();

  const handleOnClose = () => {
    if (isOpen) {
      onClose();
    }
  };

  return (
    <ModalBackdrop
      labelledBy={titleId}
      describedBy={description ? descriptionId : undefined}
      {...backdropProps}
      isOpen={isOpen}
      onClose={handleOnClose}
    >
      <section className={cnRoot}>
        <div className={cnHeader}>
          <div className={cnTitleContainer}>
            <h2 className={cnTitle} id={titleId}>
              {title}
            </h2>

            {hasCloseButton && (
              <IconButton variant="ghost" size="s" onClick={handleOnClose}>
                <SvgClose width={16} height={16} />
              </IconButton>
            )}
          </div>
          {description && (
            <p className={cnDescription} id={descriptionId}>
              {description}
            </p>
          )}
        </div>

        {children}
      </section>
    </ModalBackdrop>
  );
};
