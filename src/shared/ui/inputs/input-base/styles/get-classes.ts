import classNames from 'classnames/bind';

import type { InputBaseOwnProps } from '../input-base';

import styles from './input-base.module.scss';

const cn = classNames.bind(styles);

interface Props extends Pick<InputBaseOwnProps, 'variant' | 'isInvalid'> {
  isDisabled: boolean;
}

export const getClasses = ({ variant, isInvalid, isDisabled }: Props) => {
  const cnRoot = cn('input', `input--${variant}`, {
    'input--invalid': isInvalid,
    'input--disabled': isDisabled,
  });

  const cnControl = cn('input__control');

  const cnSlot = cn('input__slot');

  const cnClear = cn('input__clear');

  const cnErrorIcon = cn('input__error-icon');

  return {
    cnRoot,
    cnControl,
    cnSlot,
    cnClear,
    cnErrorIcon,
  };
};
