'use client';

import {
  type ComponentPropsWithRef,
  type FC,
  type MouseEvent,
  type ReactNode,
  useEffect,
  useMemo,
  useRef,
} from 'react';

import { SvgCheck, SvgMinus } from '@shared/assets/icons/components/common';
import { mergeRefs } from '@shared/lib';

import { getClasses } from './styles/get-classes';

type NativeCheckboxProps = Omit<ComponentPropsWithRef<'input'>, 'type' | 'className' | 'children'>;

export interface CheckboxOwnProps {
  className?: string;
  label?: ReactNode;
  /**
   * Mixed state, e.g. "select all" while only part of the list is checked.
   * Controlled only: a click clears it in the DOM, so the parent decides what comes next.
   */
  isIndeterminate?: boolean;
  isInvalid?: boolean;
}

export type CheckboxProps = CheckboxOwnProps & NativeCheckboxProps;

const preventMultiClickSelection = (event: MouseEvent<HTMLLabelElement>) => {
  if (event.detail > 1) {
    event.preventDefault();
  }
};

export const Checkbox: FC<CheckboxProps> = ({
  className,
  label,
  isIndeterminate = false,
  isInvalid = false,
  ref,
  disabled = false,
  ...props
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const setRefs = useMemo(() => mergeRefs(inputRef, ref), [ref]);

  // `indeterminate` has no HTML attribute, only a DOM property. No deps on purpose:
  // a click resets the property, and the next render has to put it back.
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = isIndeterminate;
    }
  });

  const { cnRoot, cnInput, cnBox, cnIcon, cnLabel } = getClasses({
    className,
    isIndeterminate,
    isInvalid,
    isDisabled: disabled,
  });

  return (
    // The handler only guards text selection, the input still owns all the interaction.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <label className={cnRoot} onMouseDown={preventMultiClickSelection}>
      <input
        ref={setRefs}
        type="checkbox"
        className={cnInput}
        disabled={disabled}
        aria-invalid={isInvalid || undefined}
        {...props}
      />

      <span className={cnBox} aria-hidden>
        {isIndeterminate ? <SvgMinus className={cnIcon} /> : <SvgCheck className={cnIcon} />}
      </span>

      {label && <span className={cnLabel}>{label}</span>}
    </label>
  );
};
