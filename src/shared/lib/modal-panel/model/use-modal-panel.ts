import { useContext } from 'react';

import { useAppDispatch, useAppSelector } from '@shared/lib/redux';

import { matchesRoute } from '../lib/match-route';
import { getPanelKey, type PanelId } from '../lib/panel-id';

import { closed, opened, selectOpenPanel } from './modal-panel.slice';
import { PanelContext } from './panel-context';

/**
 * Open, close and read a modal panel from anywhere. Inside a component made with
 * createModalPanel the id comes from context; anywhere else pass it explicitly.
 *
 * `Route` lists the panel's steps: `useModalPanel<'remove' | 'remove/success'>()`.
 */
export const useModalPanel = <Route extends string = string>(panelId?: PanelId) => {
  const contextPanelId = useContext(PanelContext);
  const resolvedPanelId = panelId ?? contextPanelId;

  if (!resolvedPanelId) {
    throw new Error('useModalPanel: pass a panelId or call it inside a createModalPanel component.');
  }

  const key = getPanelKey(resolvedPanelId);

  const dispatch = useAppDispatch();
  const openPanel = useAppSelector((state) => selectOpenPanel(state, key));

  const isOpen = (route?: Route) =>
    Boolean(openPanel) && (route === undefined || matchesRoute(openPanel?.route ?? '', route));

  const open = (route?: Route) => {
    dispatch(opened({ key, route: route ?? '' }));
  };

  const close = () => {
    dispatch(closed({ key }));
  };

  const toggle = (route?: Route) => {
    if (openPanel) {
      close();
    } else {
      open(route);
    }
  };

  /** The step the panel is on, e.g. for `<Switch expression={route}>`; null while closed. */
  const route = (openPanel?.route ?? null) as Route | null;

  return { isOpen, route, open, close, toggle };
};
