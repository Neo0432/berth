import classNames from 'classnames/bind';

import classes from './toast-container.module.scss';

const cn = classNames.bind(classes);

export const getClasses = () => {
  const cnRoot = cn('toast-container');
  const cnToast = cn('toast-container__toast');

  return { cnRoot, cnToast };
};
