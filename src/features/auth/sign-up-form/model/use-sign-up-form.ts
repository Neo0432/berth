import { useId } from 'react';
import { useForm } from 'react-hook-form';

import { berthApi } from '@shared/api/berth-api';
import type { RegisterDto } from '@shared/api/berth-api/types/generated';
import { logger } from '@shared/lib';

import { defaultValues, resolver, type SignUpFormFieldsType } from '../lib/form-resolver';

export const useSignUpForm = () => {
  const formId = useId();
  const formMethods = useForm<SignUpFormFieldsType>({
    resolver,
    defaultValues,
  });

  const {
    control,
    formState: { isDirty, isValid },
    watch,
    handleSubmit,
  } = formMethods;

  const [register, { isLoading }] = berthApi.auth.useRegisterMutation();

  const usernameValue = watch('username');

  const onSubmit = handleSubmit((data) => {
    try {
      const preparedData: RegisterDto = {
        email: data.email,
        password: data.password,
        username: data.username,
      };

      const response = register(preparedData);
      console.log(response);
    } catch (e) {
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
