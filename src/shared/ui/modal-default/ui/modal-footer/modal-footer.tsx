import type { FC, PropsWithChildren } from 'react';

import { getClasses } from './styles/get-classes';

export interface ModalFooterProps extends PropsWithChildren {
  className?: string;
}

export const ModalFooter: FC<ModalFooterProps> = ({ className, children }) => {
  const { cnRoot } = getClasses({ className });

  return <footer className={cnRoot}>{children}</footer>;
};
