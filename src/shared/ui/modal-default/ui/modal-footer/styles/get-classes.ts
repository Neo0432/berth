import classNames from 'classnames/bind';

import type { ModalFooterProps } from '../modal-footer';

import classes from './modal-footer.module.scss';

const cn = classNames.bind(classes);

type Props = Pick<ModalFooterProps, 'className'>;

export const getClasses = ({ className }: Props) => {
  const cnRoot = cn('modal-footer', className);

  return {
    cnRoot,
  };
};
