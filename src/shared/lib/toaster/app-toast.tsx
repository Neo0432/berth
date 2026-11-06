'use client';

import { toast, type ToastOptions } from 'react-toastify';

import { ToasterApp, type ToasterAppProps } from '@shared/ui/toaster-app';

import { TOAST_CONTAINER_IDS } from './lib/constants';

export type AppToastProps = Omit<ToasterAppProps, 'onClose'> & { onClose?: () => void };
export type AppToastOptions = Pick<ToastOptions, 'toastId' | 'autoClose'>;

export const appToast = ({ onClose, ...props }: AppToastProps, options: AppToastOptions = {}) =>
  toast(({ closeToast }) => <ToasterApp {...props} onClose={() => closeToast()} />, {
    containerId: TOAST_CONTAINER_IDS.appToast,
    role: props.status === 'error' ? 'alert' : 'status',
    onClose,
    ...options,
  });

export const dismissAppToast = (toastId?: string | number) => {
  if (toastId === undefined) {
    toast.dismiss({ containerId: TOAST_CONTAINER_IDS.appToast });
  } else {
    toast.dismiss({ id: toastId, containerId: TOAST_CONTAINER_IDS.appToast });
  }
};
