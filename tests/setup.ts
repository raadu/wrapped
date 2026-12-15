import '@testing-library/jest-dom';
import { cleanup, configure } from '@testing-library/react';
import { afterEach } from 'vitest';

// The default 1000ms waitFor timeout is too tight when many test files run
// in parallel; widen it suite-wide rather than patching each call site.
configure({ asyncUtilTimeout: 3000 });

// jsdom has no ResizeObserver; tests that need real sizes stub their own.
globalThis.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
};

// jsdom has no matchMedia; react-hot-toast's <Toaster> reads it for
// reduced-motion. Report "no match" for every query.
if (!window.matchMedia) {
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList;
}

afterEach(() => {
  cleanup();
});
