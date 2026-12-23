import classNames from 'classnames/bind';

import type { IconButtonOwnProps } from '../icon-button';

import styles from './icon-button.module.scss';

const cn = classNames.bind(styles);

type Props = Pick<IconButtonOwnProps, 'className' | 'isLoading' | 'variant' | 'size'>;

export const getClasses = ({ className, isLoading, size, variant }: Props) => {
  const cnRoot = cn(
    'icon-button',
    `icon-button--${variant}`,
    `icon-button--${size}`,
    { 'icon-button--loading': isLoading },
    className,
  );

  const cnIcon = cn('icon-button__icon');

  const cnSpinner = cn('icon-button__spinner');

  return {
    cnRoot,
    cnIcon,
    cnSpinner,
  };
};
