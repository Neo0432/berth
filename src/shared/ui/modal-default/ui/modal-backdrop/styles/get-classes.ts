import classNames from 'classnames/bind';

import type { ModalBackdropProps } from '../modal-backdrop';

import classes from './modal-backdrop.module.scss';

const cn = classNames.bind(classes);

type Props = Pick<ModalBackdropProps, 'className'>;

export const getClasses = ({ className }: Props) => {
  const cnRoot = cn('modal-backdrop', className);

  return {
    cnRoot,
  };
};
