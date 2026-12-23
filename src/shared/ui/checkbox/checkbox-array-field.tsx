'use client';

import { type FieldValues, useController, type UseControllerProps } from 'react-hook-form';

import { Checkbox, type CheckboxProps } from './checkbox';

type ArrayItem = string | number;

export type CheckboxArrayFieldProps<T extends FieldValues> = UseControllerProps<T> &
  Omit<CheckboxProps, 'defaultValue' | 'checked' | 'defaultChecked' | 'value' | 'isIndeterminate'> & {
    /**
     * What this checkbox adds to the form array. Pass an array for "select all":
     * it checks once every item is in, and goes indeterminate while only some are.
     */
    value: ArrayItem | readonly ArrayItem[];
  };

const toArray = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);

/** One of several checkboxes that share a form array: each adds or removes its own `value`. */
export const CheckboxArrayField = <T extends FieldValues>({
  control,
  name,
  shouldUnregister,
  defaultValue,
  disabled,
  value,
  ...props
}: CheckboxArrayFieldProps<T>) => {
  const {
    field: { value: fieldValue, onChange, ...field },
    fieldState,
  } = useController<T>({
    control,
    name,
    shouldUnregister,
    defaultValue,
    disabled,
  });

  const selected = toArray(fieldValue);
  const ownValues = typeof value === 'object' ? value : [value];

  const isChecked = ownValues.every((item) => selected.includes(item));
  const isIndeterminate = !isChecked && ownValues.some((item) => selected.includes(item));

  const handleChange = () => {
    onChange(
      isChecked
        ? selected.filter((item) => !ownValues.includes(item as ArrayItem))
        : [...selected, ...ownValues.filter((item) => !selected.includes(item))],
    );
  };

  return (
    <Checkbox
      {...props}
      {...field}
      checked={isChecked}
      isIndeterminate={isIndeterminate}
      onChange={handleChange}
      isInvalid={fieldState.invalid}
    />
  );
};
