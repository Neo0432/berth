import { useId } from 'react';
import { useForm } from 'react-hook-form';

import { defaultValues, resolver, type SignInFormFieldsType } from '../lib/form-resolver';

export const useSignInForm = () => {
  const formId = useId();
  const formMethods = useForm<SignInFormFieldsType>({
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
