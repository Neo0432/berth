'use client';

import { type ComponentPropsWithRef, type FC, type ReactNode, useId, useMemo, useRef } from 'react';
import { useTranslations } from 'next-intl';

import { SvgAlertCircle, SvgClose } from '@shared/assets/icons/components/common';
import { mergeRefs } from '@shared/lib';
import { FieldControl, type FieldControlProps, getFieldNotifyId } from '@shared/ui/field-control';
import { IconButton } from '@shared/ui/icon-button';

import { setNativeValue } from './lib/set-native-value';
import { getClasses } from './styles/get-classes';

export const INPUT_VARIANTS = ['default', 'filled'] as const;

export type InputVariant = (typeof INPUT_VARIANTS)[number];

type OwnFieldControlProps = Omit<FieldControlProps, 'htmlFor' | 'isDisabled' | 'children'>;
type NativeInputProps = Omit<ComponentPropsWithRef<'input'>, 'className' | 'size' | 'required'>;

export interface InputBaseOwnProps extends OwnFieldControlProps {
  /** `filled` has a tinted background, e.g. for search. */
  variant?: InputVariant;
  beforeIcon?: ReactNode;
  /** Anything at the end of the field: a decorative icon or a button, e.g. a password toggle. */
  afterIcon?: ReactNode;
  /** Shows a button that clears the value while there is one. */
  hasClear?: boolean;
  onClear?: () => void;
  /** Invalid state without a message, e.g. a failed `required` rule. Defaults to having an `errorText`. */
  isInvalid?: boolean;
}

export type InputBaseProps = InputBaseOwnProps & NativeInputProps;

export const InputBase: FC<InputBaseProps> = ({
  // [field-control]
  className,
  label,
  isRequired,
  notifyBefore,
  notifyAfter,
  errorText,
  showErrorText = true,

  // [component]
  id,
  ref,
  variant = 'default',
  beforeIcon,
  afterIcon,
  hasClear = false,
  onClear,
  isInvalid: isInvalidProp,
  disabled = false,
  readOnly = false,
  placeholder,
  ...props
}) => {
  const t = useTranslations('common.actions');

  const generatedId = useId();
  const fieldId = id ?? generatedId;

  const inputRef = useRef<HTMLInputElement>(null);
  const setRefs = useMemo(() => mergeRefs(inputRef, ref), [ref]);

  const isInvalid = isInvalidProp ?? Boolean(errorText);
  const hasNotify = Boolean(notifyBefore) || (showErrorText && Boolean(errorText));
  const isClearable = hasClear && !disabled && !readOnly;
  const hasAfterSlot = isClearable || isInvalid || Boolean(afterIcon);

  const { cnRoot, cnControl, cnSlot, cnClear, cnErrorIcon } = getClasses({
    variant,
    isInvalid,
    isDisabled: disabled,
  });

  const handleClear = () => {
    const input = inputRef.current;

    if (!input) {
      return;
    }

    setNativeValue(input, '');
    input.focus();
    onClear?.();
  };

  return (
    <FieldControl
      className={className}
      htmlFor={fieldId}
      label={label}
      isRequired={isRequired}
      isDisabled={disabled}
      notifyBefore={notifyBefore}
      notifyAfter={notifyAfter}
      errorText={errorText}
      showErrorText={showErrorText}
    >
      <div className={cnRoot}>
        {beforeIcon && <span className={cnSlot}>{beforeIcon}</span>}

        <input
          ref={setRefs}
          id={fieldId}
          className={cnControl}
          disabled={disabled}
          readOnly={readOnly}
          required={isRequired}
          // The clear button hides via :placeholder-shown, which needs a placeholder to exist.
          placeholder={placeholder ?? (isClearable ? ' ' : undefined)}
          aria-invalid={isInvalid || undefined}
          aria-describedby={hasNotify ? getFieldNotifyId(fieldId) : undefined}
          {...props}
        />

        {hasAfterSlot && (
          <span className={cnSlot}>
            {isClearable && (
              <IconButton className={cnClear} size="s" aria-label={t('clear')} onClick={handleClear}>
                <SvgClose />
              </IconButton>
            )}
            {afterIcon}
            {isInvalid && <SvgAlertCircle className={cnErrorIcon} aria-hidden />}
          </span>
        )}
      </div>
    </FieldControl>
  );
};
