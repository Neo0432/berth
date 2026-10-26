import classNames from 'classnames/bind';

import type { CheckboxSkeletonProps } from '../checkbox-skeleton';

import styles from './checkbox-skeleton.module.scss';

const cn = classNames.bind(styles);

type Props = Pick<CheckboxSkeletonProps, 'className'>;

export const getSkeletonClasses = ({ className }: Props) => {
  const cnRoot = cn('checkbox-skeleton', className);

  const cnBox = cn('checkbox-skeleton__box');

  return {
    cnRoot,
    cnBox,
  };
};
