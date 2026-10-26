import { Children, isValidElement, ReactNode } from 'react';

import { SwitchCaseProps } from '../ui/switch-case/switch-case';

export const isNoDefaultState = <T extends ReactNode>(children: T): boolean => {
  return !Children.toArray(children).find((child) => {
    return isValidElement<SwitchCaseProps>(child) ? child.props?.isDefault === true : false;
  });
};
