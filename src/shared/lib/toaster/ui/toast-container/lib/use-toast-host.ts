import { useLayoutEffect, useState } from 'react';

/** Keep the same host (and toast queue) while moving it into the active modal. */
export const useToastHost = () => {
  const [host] = useState(() => document.createElement('div'));

  useLayoutEffect(() => {
    const moveHost = () => {
      const dialog = Array.from(document.querySelectorAll<HTMLDialogElement>('dialog:modal')).at(-1);
      const target = dialog ?? document.body;

      if (host.parentElement !== target) {
        target.appendChild(host);
      }
    };

    moveHost();

    // A dialog may mount, open, close or unmount without the toaster rerendering.
    const observer = new MutationObserver(moveHost);
    observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['open'] });

    return () => {
      observer.disconnect();
      host.remove();
    };
  }, [host]);

  return host;
};
