'use client';

import type { ReactNode } from 'react';

import { StoreProvider } from '@app/store';

import { ToastContainer } from '@shared/lib/toaster';

import { MockServiceWorker } from './mock-service-worker';

// Redux DevTools come from the browser extension: configureStore connects to it in development.
export const AppProviders = ({ children }: { children: ReactNode }) => (
  <StoreProvider>
    <MockServiceWorker>{children}</MockServiceWorker>
    <ToastContainer />
  </StoreProvider>
);
