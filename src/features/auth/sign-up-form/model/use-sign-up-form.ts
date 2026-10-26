import { useId } from 'react';
import { useForm } from 'react-hook-form';

import { defaultValues, resolver, type SignUpFormFieldsType } from '../lib/form-resolver';

export const useSignUpForm = () => {
  const formId = useId();
  const formMethods = useForm<SignUpFormFieldsType>({
    resolver,
    defaultValues,
  });

  const {
    control,
    formState: { isDirty, isValid, isLoading },
    watch,
    handleSubmit,
  } = formMethods;

  const usernameValue = watch('username');

  const onSubmit = handleSubmit((data) => {
    console.log(data);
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
