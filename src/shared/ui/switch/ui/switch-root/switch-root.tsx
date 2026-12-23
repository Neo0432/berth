import { Children, type FC, isValidElement, type ReactNode } from 'react';

import { isEmptyCount } from '../../lib/is-empty-count';
import { isManyDefaultState } from '../../lib/is-many-default-state';
import { isNoDefaultState } from '../../lib/is-no-default-state';
import type { SwitchCaseProps } from '../switch-case/switch-case';

export interface SwitchRootProps {
  /**
   * An expression whose result is matched against each `case` clause.
   */
  expression: unknown;

  children: ReactNode;
}

export const SwitchRoot: FC<SwitchRootProps> = ({ expression, children }) => {
  if (isEmptyCount(children)) {
    throw new Error('Empty switch cases!');
  }

  if (isNoDefaultState(children)) {
    throw new Error('Missing `isDefault` prop in switch cases!');
  }

  if (isManyDefaultState(children)) {
    throw new Error('More than one `isDefault` prop in switch cases!');
  }

  return Children.toArray(children).reduce((acc, child) => {
    if (isValidElement<SwitchCaseProps>(child)) {
      const isMatched = expression === child.props?.caseExpression;
      const isCanBeDefault = !Children.count(acc) && !!child.props?.isDefault;

      if (isMatched || isCanBeDefault) {
        return child;
      }

      return acc;
    }

    throw new Error('Erroneous switch cases!');
  }, null as ReactNode);
};
