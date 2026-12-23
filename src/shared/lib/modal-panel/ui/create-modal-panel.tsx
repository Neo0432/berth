import type { ComponentType } from 'react';

import { getPanelKey, type PanelId } from '../lib/panel-id';
import { PanelContext } from '../model/panel-context';
import { useCloseOnUnmount } from '../model/use-close-on-unmount';

interface CreateModalPanelParams<Props extends object> {
  panelId: PanelId;
  Component: ComponentType<Props>;
}

/**
 * Wraps a modal component: hooks inside it get the panel id from context, and the
 * panel closes when the component unmounts. Pass `panelId` to the result to target
 * a specific instance: `<RemoveCard panelId={REMOVE_CARD(card.id)} />`.
 */
export const createModalPanel = <Props extends object>({ panelId, Component }: CreateModalPanelParams<Props>) => {
  const ModalPanel = ({ panelId: instancePanelId, ...props }: Props & { panelId?: PanelId }) => {
    const resolvedPanelId = instancePanelId ?? panelId;

    useCloseOnUnmount(getPanelKey(resolvedPanelId));

    return (
      <PanelContext value={resolvedPanelId}>
        <Component {...(props as Props)} />
      </PanelContext>
    );
  };

  ModalPanel.displayName = `ModalPanel(${Component.displayName ?? Component.name})`;

  return ModalPanel;
};
