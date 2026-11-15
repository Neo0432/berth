'use client';

import { useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { useTranslations } from 'next-intl';
import { Slide, ToastContainer as ToastifyContainer } from 'react-toastify';

import { TOAST_CONTAINER_IDS } from '../../lib/constants';

import { useToastHost } from './lib/use-toast-host';
import { getClasses } from './styles/get-classes';

const subscribe = () => () => undefined;
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

const ToastViewport = () => {
  const host = useToastHost();
  const t = useTranslations('common.toaster');
  const { cnRoot, cnToast } = getClasses();

  return createPortal(
    <ToastifyContainer
      containerId={TOAST_CONTAINER_IDS.appToast}
      className={cnRoot}
      toastClassName={cnToast}
      aria-label={t('notifications')}
      position="top-right"
      autoClose={5000}
      limit={3}
      closeButton={false}
      closeOnClick={false}
      hideProgressBar
      icon={false}
      pauseOnHover
      pauseOnFocusLoss
      draggable={false}
      transition={Slide}
    />,
    host,
  );
};

export const ToastContainer = () => {
  const isClient = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  return isClient ? <ToastViewport /> : null;
};
