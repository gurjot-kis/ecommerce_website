export {};

declare global {
  interface Window {
    bootstrap?: {
      Modal: {
        getInstance: (element: Element) => { hide: () => void } | null;
        getOrCreateInstance: (element: Element) => {
          show: () => void;
          hide: () => void;
        };
      };
      Carousel: {
        getInstance: (element: Element) => { dispose: () => void } | null;
        new (
          element: Element,
          options?: { ride?: string }
        ): unknown;
      };
    };
  }
}
