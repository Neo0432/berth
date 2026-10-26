import { Children, ReactNode } from 'react';

export const isEmptyCount = <T extends ReactNode>(children: T): boolean => {
  return !Children.count(children);
};
