import { useId } from 'react';
import { useTranslations } from 'next-intl';
import { useForm, useWatch } from 'react-hook-form';

import { setRegistrationEmail } from '@entities/auth';

import { berthApi } from '@shared/api/berth-api';
import type { RegisterDto } from '@shared/api/berth-api/types/generated';
import { logger } from '@shared/lib';
import { useAppDispatch } from '@shared/lib/redux';
import { appToast } from '@shared/lib/toaster';

import { defaultValues, resolver, type SignUpFormFieldsType } from '../lib/form-resolver';

export interface SignUpFormHookProps {
  onRegistration?: () => void;
}

export const useSignUpForm = ({ onRegistration }: SignUpFormHookProps) => {
  const t = useTranslations('common.notifications');
  const dispatch = useAppDispatch();
  const formId = useId();
  const formMethods = useForm<SignUpFormFieldsType>({
    resolver,
    defaultValues,
    mode: 'onChange',
  });

  const {
    control,
    formState: { isDirty, isValid },
    handleSubmit,
  } = formMethods;

  const [register, { isLoading }] = berthApi.auth.useRegisterMutation();

  //TODO: add check for is username available on backend
  const usernameValue = useWatch({ control, name: 'username' });

  const onSubmit = handleSubmit(async (data) => {
    try {
      const preparedData: RegisterDto = {
        email: data.email,
        password: data.password,
        username: data.username,
      };

      await register(preparedData).unwrap();
      dispatch(setRegistrationEmail(preparedData.email));
      onRegistration?.();
    } catch (e) {
      appToast({ status: 'error', description: t('requestFailed') });
      logger.error(e);
    }
  });

  const isSubmitAvailable = isDirty && isValid;

  return {
    formId,
    control,
    usernameValue,
    isSubmitAvailable,
    isLoading,
    onSubmit,
  };
};
