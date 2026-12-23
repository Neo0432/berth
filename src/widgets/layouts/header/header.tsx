'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { useAuthModal } from '@features/auth';

import { headerRoutes } from '@entities/header';

import { Button } from '@shared/ui';
import { Logo } from '@shared/ui/logo/logo';
import { Menu } from '@shared/ui/menu/menu';

import { getClasses } from './styles/get-classes';

export const Header = () => {
  const { cnRoot, cnContent } = getClasses();

  const { open } = useAuthModal();

  //TODO: refactor with auth-logic
  const isAuthorized = false;

  const pathname = usePathname();

  return (
    <header className={cnRoot}>
      <div className={cnContent}>
        <Logo variant="dark" />

        <Menu>
          {headerRoutes.map((route, index) => (
            <Menu.Item key={index}>
              <Menu.Button
                as={Link}
                href={route.href}
                isSelected={route.href === pathname}
                aria-label={route.ariaLabel}
              >
                {route.label}
              </Menu.Button>
            </Menu.Item>
          ))}
        </Menu>

        {/* eslint-disable-next-line */}
        {!isAuthorized && (
          <Button variant="outline" size="s" onClick={() => open('sign-in')}>
            Log In
          </Button>
        )}
      </div>
    </header>
  );
};
