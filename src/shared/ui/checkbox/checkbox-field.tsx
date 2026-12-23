'use client';

import { type FieldValues, useController, type UseControllerProps } from 'react-hook-form';

import { Checkbox, type CheckboxProps } from './checkbox';

export type CheckboxFieldProps<T extends FieldValues> = UseControllerProps<T> &
  Omit<CheckboxProps, 'defaultValue' | 'checked' | 'defaultChecked'>;

/** A checkbox bound to a boolean form value. */
export const CheckboxField = <T extends FieldValues>({
  control,
  name,
  shouldUnregister,
  defaultValue,
  disabled,
  ...props
}: CheckboxFieldProps<T>) => {
  const {
    field: { value, onChange, ...field },
    fieldState,
  } = useController<T>({
    control,
    name,
    shouldUnregister,
    defaultValue,
    disabled,
  });

  return (
    <Checkbox
      {...props}
      {...field}
      checked={Boolean(value)}
      onChange={(event) => onChange(event.target.checked)}
      isInvalid={fieldState.invalid}
    />
  );
};
