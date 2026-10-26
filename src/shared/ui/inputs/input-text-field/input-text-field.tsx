import { type FieldValues, useController, type UseControllerProps } from 'react-hook-form';

import { InputBase, type InputBaseProps } from '../input-base';

export type InputTextFieldProps<T extends FieldValues> = UseControllerProps<T> & Omit<InputBaseProps, 'defaultValue'>;

export const InputTextField = <T extends FieldValues>({
  control,
  name,
  shouldUnregister,
  defaultValue,
  ...props
}: InputTextFieldProps<T>) => {
  const { field, fieldState } = useController<T>({
    control,
    name,
    shouldUnregister,
    defaultValue,
  });

  const errorText = fieldState.error?.message;

  return <InputBase {...props} {...field} errorText={errorText} />;
};
