'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { type FieldValues, useController, type UseControllerProps } from 'react-hook-form';

import { SvgEye, SvgEyeOff } from '@shared/assets/icons/components/common';
import { IconButton } from '@shared/ui/icon-button';

import { InputBase, type InputBaseProps } from '../input-base';

export type InputPasswordFieldProps<T extends FieldValues> = UseControllerProps<T> &
  Omit<InputBaseProps, 'defaultValue' | 'type' | 'afterIcon' | 'hasClear' | 'onClear'>;

export const InputPasswordField = <T extends FieldValues>({
  control,
  name,
  shouldUnregister,
  defaultValue,
  disabled,
  ...props
}: InputPasswordFieldProps<T>) => {
  const t = useTranslations('common.actions');
  const [isVisible, setIsVisible] = useState(false);

  const { field, fieldState } = useController<T>({
    control,
    name,
    shouldUnregister,
    defaultValue,
    disabled,
  });

  const errorText = fieldState.error?.message;

  return (
    <InputBase
      {...props}
      {...field}
      type={isVisible ? 'text' : 'password'}
      errorText={errorText}
      afterIcon={
        // A toggle button: the label stays the same and aria-pressed carries the state.
        <IconButton
          size="s"
          aria-label={t('showPassword')}
          aria-pressed={isVisible}
          disabled={field.disabled}
          onClick={() => setIsVisible((value) => !value)}
        >
          {isVisible ? <SvgEyeOff /> : <SvgEye />}
        </IconButton>
      }
    />
  );
};
