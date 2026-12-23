import classNames from 'classnames/bind';

import classes from './sign-up-form.module.scss';

const cn = classNames.bind(classes);

export const getClasses = () => {
  const cnRoot = cn('form');

  const cnCreateAccount = cn('form__sign-in');

  return {
    cnRoot,
    cnCreateAccount,
  };
};
