import { combineSlices, configureStore } from '@reduxjs/toolkit';
import { render, type RenderOptions } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NextIntlClientProvider } from 'next-intl';
import type { ReactElement, ReactNode } from 'react';
import { Provider } from 'react-redux';

import { berthApiCore } from '@shared/api/berth-api';
import { routing } from '@shared/i18n';
import common from '@shared/i18n/locales/en/common.json';
import validation from '@shared/i18n/locales/en/validation.json';
import { modalPanelSlice } from '@shared/lib/modal-panel';

const messages = { common, validation };

/**
 * The same reducers as app/store/make-store. Rebuilt here because `shared` may not
 * import from `app`; keep the two lists in sync.
 */
const createTestStore = () =>
  configureStore({
    reducer: combineSlices(berthApiCore, modalPanelSlice),
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(berthApiCore.middleware),
  });

/**
 * Renders the way the app does: same providers, but a fresh store per test so the
 * RTK Query cache never leaks between cases.
 */
export const renderWithProviders = (ui: ReactElement, options?: Omit<RenderOptions, 'wrapper'>) => {
  const store = createTestStore();

  const Wrapper = ({ children }: { children: ReactNode }) => (
    <NextIntlClientProvider locale={routing.defaultLocale} messages={messages}>
      <Provider store={store}>{children}</Provider>
    </NextIntlClientProvider>
  );

  return {
    user: userEvent.setup(),
    store,
    ...render(ui, { wrapper: Wrapper, ...options }),
  };
};

export * from '@testing-library/react';
