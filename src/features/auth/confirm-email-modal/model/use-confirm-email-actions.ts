import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';

import { selectResendAvailableAt, setResendAvailableAt } from '@entities/auth';

import { berthApi } from '@shared/api/berth-api';
import { logger } from '@shared/lib';
import { useAppDispatch, useAppSelector } from '@shared/lib/redux';
import { appToast } from '@shared/lib/toaster';

const RESEND_COOLDOWN_MS = 60_000;

export const useConfirmEmailActions = (email: string | null, isOpen: boolean) => {
  const t = useTranslations('common.notifications');
  const dispatch = useAppDispatch();
  const resendAvailableAt = useAppSelector(selectResendAvailableAt);
  const [countdown, setCountdown] = useState<{ deadline: number; seconds: number }>();

  const [resendVerification, { isLoading }] = berthApi.auth.useResendVerificationMutation({
    fixedCacheKey: 'confirm-email-resend',
  });

  useEffect(() => {
    if (!isOpen || resendAvailableAt === undefined) return;

    const tick = () => {
      const millisecondsLeft = resendAvailableAt - Date.now();
      setCountdown({ deadline: resendAvailableAt, seconds: Math.max(0, Math.ceil(millisecondsLeft / 1000)) });

      if (millisecondsLeft > 0) {
        timeout = setTimeout(tick, millisecondsLeft % 1000 || 1000);
      }
    };

    let timeout = setTimeout(tick, 0);
    return () => clearTimeout(timeout);
  }, [isOpen, resendAvailableAt]);

  const remainingSeconds = countdown && countdown.deadline === resendAvailableAt ? countdown.seconds : undefined;

  const onConfirm = async () => {
    if (!email || isLoading || (resendAvailableAt !== undefined && Date.now() < resendAvailableAt)) return;

    try {
      await resendVerification({ email }).unwrap();
      dispatch(setResendAvailableAt({ email, availableAt: Date.now() + RESEND_COOLDOWN_MS }));
      appToast({
        status: 'success',
        description: t('emailSent'),
      });
    } catch (e) {
      logger.error(e);
    }
  };

  return {
    onConfirm,
    isLoading,
    canResend: Boolean(email) && !isLoading && (resendAvailableAt === undefined || remainingSeconds === 0),
    remainingSeconds: remainingSeconds ?? 0,
  };
};
