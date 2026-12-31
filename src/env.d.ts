/// <reference types="astro/client" />

interface Window {
  /** Google Analytics; missing on previews and when a visitor blocks it. */
  gtag?: (...args: unknown[]) => void;
}
