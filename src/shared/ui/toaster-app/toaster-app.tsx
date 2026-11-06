'use client';

import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';

import { SvgClose } from '@shared/assets/icons/components/common';
import { IconButton } from '@shared/ui/icon-button';

import { getToasterIcon } from './lib/get-toaster-icon';
import type { ToasterStatus } from './model/types';
import { getClasses } from './styles/get-classes';

export interface ToasterAppActionSlotProps {
  className: string;
  onClose: () => void;
}

export interface ToasterAppProps {
  className?: string;
  status?: ToasterStatus;
  title?: string;
  description: string;
  actionSlot?: (props: ToasterAppActionSlotProps) => ReactNode;
  onClose: () => void;
}

export const ToasterApp = ({
  className,
  status = 'success',
  title,
  description,
  actionSlot,
  onClose,
}: ToasterAppProps) => {
  const t = useTranslations('common.toaster');
  const { cnRoot, cnIcon, cnContent, cnTitle, cnDescription, cnActions, cnAction, cnClose } = getClasses({
    className,
    status,
  });

  return (
    <div className={cnRoot}>
      <span className={cnIcon} aria-hidden="true">
        {getToasterIcon(status)}
      </span>
      <div className={cnContent}>
        {title && <p className={cnTitle}>{title}</p>}
        <p className={cnDescription}>{description}</p>
      </div>
      <div className={cnActions}>
        {actionSlot?.({ className: cnAction, onClose })}
        <IconButton className={cnClose} size="s" aria-label={t('close')} onClick={onClose}>
          <SvgClose />
        </IconButton>
      </div>
    </div>
  );
};
