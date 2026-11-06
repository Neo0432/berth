import type { ReactNode } from 'react';

import { SvgAlertCircle, SvgCheckCircle, SvgInfo } from '@shared/assets/icons/components/common';

import type { ToasterStatus } from '../model/types';

const TOASTER_ICONS: Record<ToasterStatus, ReactNode> = {
  success: <SvgCheckCircle width={20} height={20} />,
  error: <SvgAlertCircle width={20} height={20} />,
  info: <SvgInfo width={20} height={20} />,
};

export const getToasterIcon = (status: ToasterStatus) => TOASTER_ICONS[status];
