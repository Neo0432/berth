import classNames from 'classnames/bind';

import type { ToasterAppProps } from '../toaster-app';

import classes from './toaster-app.module.scss';

const cn = classNames.bind(classes);

export const getClasses = ({ className, status }: Pick<ToasterAppProps, 'className' | 'status'>) => {
  const cnRoot = cn('toaster', `toaster--${status}`, className);

  const cnIcon = cn('toaster__icon');

  const cnContent = cn('toaster__content');

  const cnTitle = cn('toaster__title');

  const cnDescription = cn('toaster__description');

  const cnActions = cn('toaster__actions');

  const cnAction = cn('toaster__action');

  const cnClose = cn('toaster__close');

  return {
    cnRoot,
    cnIcon,
    cnContent,
    cnTitle,
    cnDescription,
    cnActions,
    cnAction,
    cnClose,
  };
};
