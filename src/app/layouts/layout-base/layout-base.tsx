import type { FC, ReactNode } from 'react';

import { AuthWidget } from '@widgets/auth';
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
      <AuthWidget />
      <main className={cnRoot}>{children}</main>
      <Footer />
    </>
  );
};
