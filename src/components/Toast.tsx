import type { ReactNode } from 'react';
import clsx from 'clsx';
import { toast } from 'react-hot-toast';
import { FaCheckCircle, FaExclamationCircle, FaTimes } from 'react-icons/fa';

type ToastType = 'success' | 'error' | 'info';

interface ShowToastOptions {
  duration?: number;
  type?: ToastType;
}

const icons: Record<ToastType, ReactNode> = {
  success: <FaCheckCircle className="wrapped-toast-icon" aria-hidden="true" />,
  error: (
    <FaExclamationCircle className="wrapped-toast-icon" aria-hidden="true" />
  ),
  info: null,
};

// A dismissible toast in the wrapped look. Rendered by the <Toaster> in
// main.tsx, outside the themed page, so it keeps the classic colours.
export function showToast(
  message: ReactNode,
  options?: ShowToastOptions,
): string {
  const { duration = 2000, type = 'success' } = options ?? {};

  return toast.custom(
    (t) => (
      <div
        className={clsx(
          'wrapped-toast',
          `is-${type}`,
          t.visible ? 'is-visible' : 'is-leaving',
        )}
      >
        {icons[type]}
        <div className="wrapped-toast-message">{message}</div>
        <button
          type="button"
          className="wrapped-toast-close"
          onClick={() => toast.dismiss(t.id)}
          aria-label="Dismiss"
        >
          <FaTimes aria-hidden="true" />
        </button>
      </div>
    ),
    { duration, position: 'bottom-right' },
  );
}
