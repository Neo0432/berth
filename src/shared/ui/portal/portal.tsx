'use client';

import { type ReactNode, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';

type PortalId = 'root-portal' | 'popper-portal' | 'mobile-portal';

export interface PortalProps {
  children: ReactNode;
  containerId?: PortalId;
}

const noop = () => undefined;
const emptySubscribe = () => noop;

const getContainer = (containerId: string) => {
  const portalContainer = document.getElementById(containerId);

  if (!portalContainer) {
    throw new Error('ERROR! Please add portal container with proper id attribute.');
  }

  return portalContainer;
};

export const Portal = ({ children, containerId = 'root-portal' }: PortalProps) => {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  if (!isClient) {
    return null;
  }

  return createPortal(children, getContainer(containerId));
};
