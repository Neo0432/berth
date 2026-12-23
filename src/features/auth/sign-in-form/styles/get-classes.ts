import classNames from 'classnames/bind';

import classes from './sign-in-form.module.scss';

const cn = classNames.bind(classes);

export const getClasses = () => {
  const cnRoot = cn('form');

  const cnForgotPass = cn('form__forgot-pass');

  const cnCreateAccount = cn('form__create-account');

  return {
    cnRoot,
    cnForgotPass,
    cnCreateAccount,
  };
};
