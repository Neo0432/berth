import classNames from 'classnames/bind';

import classes from './auth-widget.module.scss';

const cn = classNames.bind(classes);

export const getClasses = () => {
  const cnRoot = cn('auth-widget');

  return {
    cnRoot,
  };
};
