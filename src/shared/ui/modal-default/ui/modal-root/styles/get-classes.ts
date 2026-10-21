import classNames from 'classnames/bind';

import type { ModalRootProps } from '../modal-root';

import classes from './modal-root.module.scss';

const cn = classNames.bind(classes);

type Props = Pick<ModalRootProps, 'className' | 'size'>;

export const getClasses = ({ className, size }: Props) => {
  const cnRoot = cn('modal-root', `modal-root--${size}`, className);

  const cnHeader = cn('modal-root__header');

  const cnTitleContainer = cn('modal-root__title-container');

  const cnTitle = cn('modal-root__title');

  const cnDescription = cn('modal-root__description');

  return {
    cnRoot,
    cnHeader,
    cnTitleContainer,
    cnTitle,
    cnDescription,
  };
};
