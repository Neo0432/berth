import type { FC, ReactNode } from 'react';

export interface SwitchCaseProps {
  /**
   * A `case` clause used to match against `expression`. If the value of `expression` matches the value of any `caseExpressionN`, execution starts from the first statement after that `case` clause until either the end of the `switch` statement or the first encountered `break`.
   */
  caseExpression?: unknown;

  /**
   * A `default` clause. If provided, this clause is executed if the value of `expression` doesn't match any of the `case` clauses. A `switch` statement can only have one `default` clause.
   */
  isDefault?: boolean;

  children: ReactNode;
}

// `caseExpression` and `isDefault` are read by SwitchRoot from the element's props;
// the case itself only renders its children.
export const SwitchCase: FC<SwitchCaseProps> = ({ children }) => children;
