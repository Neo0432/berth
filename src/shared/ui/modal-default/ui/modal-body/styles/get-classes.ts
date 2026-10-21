import classNames from 'classnames/bind';

import type { ModalBodyProps } from '../modal-body';

import classes from './modal-body.module.scss';

const cn = classNames.bind(classes);

type Props = Pick<ModalBodyProps, 'className'>;

export const getClasses = ({ className }: Props) => {
  const cnRoot = cn('modal-body', className);

  return {
    cnRoot,
  };
};
