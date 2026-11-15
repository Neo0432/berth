# appToast

Displays application notifications using `react-toastify` and the shared `ToasterApp` UI.
The `ToastContainer` is already mounted in `AppProviders`; do not add another one to a page.
Its DOM host moves into the active modal dialog so notifications remain visible and interactive.
Call the service from client-side event handlers or hooks. Pass translated text from the caller.

## Basic usage

```tsx
import { appToast, dismissAppToast } from '@shared/lib/toaster';

const id = appToast({
  status: 'success',
  description: t('applicationSent'),
});

dismissAppToast(id); // Dismiss one notification.
dismissAppToast(); // Dismiss all currently displayed app notifications.
```

Notifications appear at the top right, close after **5 seconds**, and pause on hover
or when the window loses focus. Up to **3** are displayed; additional notifications wait in a queue.

## Arguments

`appToast(props, options?)` returns a toast ID (`string | number`).

| Prop          | Description                                                                               |
| ------------- | ----------------------------------------------------------------------------------------- |
| `description` | Required message text.                                                                    |
| `status`      | `success` (default), `error`, or `info`.                                                  |
| `title`       | Optional heading above the message.                                                       |
| `actionSlot`  | Renders an action; receives `{ className, onClose }`.                                     |
| `onClose`     | Optional callback, called once on dismissal, including timeout or programmatic dismissal. |
| `className`   | Optional class for the notification UI.                                                   |

| Option      | Description                                                            |
| ----------- | ---------------------------------------------------------------------- |
| `toastId`   | Stable ID to prevent duplicates while the same notification is active. |
| `autoClose` | Timeout in milliseconds, or `false` to keep the notification open.     |

## Notification with an action

```tsx
appToast(
  {
    status: 'info',
    description: t('draftSaved'),
    actionSlot: ({ className, onClose }) => (
      <button
        type="button"
        className={className}
        onClick={() => {
          openDraft();
          onClose();
        }}
      >
        {t('view')}
      </button>
    ),
  },
  { toastId: 'draft-saved', autoClose: false },
);
```

Use the provided `className` for the action styling. Actions do not close the toast
automatically: call the slot's `onClose` when appropriate.
