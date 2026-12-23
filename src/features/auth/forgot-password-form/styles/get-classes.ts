import classNames from 'classnames/bind';

import classes from './forgot-password-form.module.scss';

const cn = classNames.bind(classes);

export const getClasses = () => {
  const cnRoot = cn('form');

  const cnBackToSignIn = cn('form__back-to-sign-in');

  return {
    cnRoot,
    cnBackToSignIn,
  };
};
