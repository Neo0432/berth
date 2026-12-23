import { Children, isValidElement, ReactNode } from 'react';

import { SwitchCaseProps } from '../ui/switch-case/switch-case';

export const isManyDefaultState = <T extends ReactNode>(children: T): boolean => {
  return (
    Children.toArray(children).filter((child) => {
      return isValidElement<SwitchCaseProps>(child) ? child.props?.isDefault === true : false;
    }).length > 1
  );
};
