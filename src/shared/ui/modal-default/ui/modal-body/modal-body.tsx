import type { FC, PropsWithChildren } from 'react';

import { getClasses } from './styles/get-classes';

export interface ModalBodyProps extends PropsWithChildren {
  className?: string;
}

export const ModalBody: FC<ModalBodyProps> = ({ className, children }) => {
  const { cnRoot } = getClasses({ className });

  return <div className={cnRoot}>{children}</div>;
};
