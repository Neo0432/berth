import type { FC, ReactNode } from 'react';

import { Footer, Header } from '@widgets/layouts';

import { getClasses } from './styles/get-classes';

export interface LayoutBaseProps {
  children: ReactNode;
}

export const LayoutBase: FC<LayoutBaseProps> = ({ children }) => {
  const { cnRoot } = getClasses();
  return (
    <>
      <Header />
      <main className={cnRoot}>{children}</main>
      <Footer />
    </>
  );
};
