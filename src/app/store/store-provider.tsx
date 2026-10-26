'use client';

import { type ReactNode, useState } from 'react';
import { Provider } from 'react-redux';

import { makeStore } from './make-store';

/** One store per request on the server, one per tab in the browser. */
export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [store] = useState(makeStore);

  return <Provider store={store}>{children}</Provider>;
};
