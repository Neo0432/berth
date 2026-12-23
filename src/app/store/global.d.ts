import type { AppDispatch as StoreDispatch, RootState as StoreState } from './make-store';

/**
 * Global so that lower FSD layers can type their hooks and selectors
 * (shared/lib/redux) without importing from `app`, which the boundaries forbid.
 */
declare global {
  type RootState = StoreState;
  type AppDispatch = StoreDispatch;
}
