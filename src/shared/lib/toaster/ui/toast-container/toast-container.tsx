'use client';

import { useTranslations } from 'next-intl';
import { Slide, ToastContainer as ToastifyContainer } from 'react-toastify';

import { TOAST_CONTAINER_IDS } from '../../lib/constants';

import { getClasses } from './styles/get-classes';

export const ToastContainer = () => {
  const t = useTranslations('common.toaster');
  const { cnRoot, cnToast } = getClasses();

  return (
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
    />
  );
};
