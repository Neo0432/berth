import { useEffect, useRef } from 'react';

import { useAppDispatch } from '@shared/lib/redux';

import type { PanelKey } from '../lib/panel-id';

import { closed } from './modal-panel.slice';

/**
 * Closes the panel when its component leaves the page, so it does not reopen by
 * itself the next time that component mounts.
 *
 * The close is deferred: in development StrictMode runs this cleanup and mounts
 * the effect again right away. Only a key that is still gone after that really left.
 */
export const useCloseOnUnmount = (key: PanelKey) => {
  const dispatch = useAppDispatch();
  const mountedKeyRef = useRef<PanelKey | null>(null);

  useEffect(() => {
    mountedKeyRef.current = key;

    return () => {
      mountedKeyRef.current = null;

      queueMicrotask(() => {
        if (mountedKeyRef.current !== key) {
          dispatch(closed({ key }));
        }
      });
    };
  }, [dispatch, key]);
};
