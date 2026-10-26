import { useId } from 'react';
import { useForm } from 'react-hook-form';

import { defaultValues, type ForgotPasswordFormFieldsType, resolver } from '../lib/form-resolver';

export const useForgotPasswordForm = () => {
  const formId = useId();
  const formMethods = useForm<ForgotPasswordFormFieldsType>({
    resolver,
    defaultValues,
  });

  const {
    control,
    formState: { isDirty, isValid, isLoading },
    handleSubmit,
  } = formMethods;

  const onSubmit = handleSubmit((data) => {
    console.log(data);
  });

  const isSubmitAvailable = isDirty && isValid;

  return {
    formId,
    control,
    isSubmitAvailable,
    isLoading,
    onSubmit,
  };
};
