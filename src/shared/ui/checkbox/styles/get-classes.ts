import classNames from 'classnames/bind';

import type { CheckboxOwnProps } from '../checkbox';

import styles from './checkbox.module.scss';

const cn = classNames.bind(styles);

interface Props extends Pick<CheckboxOwnProps, 'className' | 'isIndeterminate' | 'isInvalid'> {
  isDisabled: boolean;
}

export const getClasses = ({ className, isIndeterminate, isInvalid, isDisabled }: Props) => {
  const cnRoot = cn(
    'checkbox',
    {
      'checkbox--indeterminate': isIndeterminate,
      'checkbox--invalid': isInvalid,
      'checkbox--disabled': isDisabled,
    },
    className,
  );

  const cnInput = cn('checkbox__input');

  const cnBox = cn('checkbox__box');

  const cnIcon = cn('checkbox__icon');

  const cnLabel = cn('checkbox__label');

  return {
    cnRoot,
    cnInput,
    cnBox,
    cnIcon,
    cnLabel,
  };
};
