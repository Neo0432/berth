import { useId } from 'react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';

import { setUser } from '@entities/user';

import { berthApi } from '@shared/api/berth-api';
import { logger } from '@shared/lib';
import { useAppDispatch } from '@shared/lib/redux';
import { appToast } from '@shared/lib/toaster';

import { createResolver, defaultValues, type SignInFormFieldsType } from '../lib/form-resolver';

export interface SignInFormHookProps {
  onSignIn?: () => void;
}

export const useSignInForm = ({ onSignIn }: SignInFormHookProps = {}) => {
  const tValidation = useTranslations('validation');
  const tNotifications = useTranslations('common.notifications');
  const dispatch = useAppDispatch();

  const formId = useId();
  const formMethods = useForm<SignInFormFieldsType>({
    resolver: createResolver(tValidation),
    defaultValues,
    mode: 'onChange',
  });

  const {
    control,
    formState: { isDirty, isValid, isLoading },
    handleSubmit,
  } = formMethods;

  const [login, { isLoading: isLoginLoading }] = berthApi.auth.useLoginMutation();

  const onSubmit = handleSubmit(async (data) => {
    try {
      const response = await login({
        identifier: data.email,
        password: data.password,
      }).unwrap();

      dispatch(setUser({ ...response }));

      appToast({
        status: 'success',
        description: tNotifications('signedIn'),
      });
      onSignIn?.();
    } catch (e) {
      logger.error(e);
      appToast({ status: 'error', description: tNotifications('requestFailed') });
    }
  });

  const isSubmitAvailable = isDirty && isValid;

  return {
    formId,
    control,
    isSubmitAvailable,
    isLoading: isLoading || isLoginLoading,
    onSubmit,
  };
};
