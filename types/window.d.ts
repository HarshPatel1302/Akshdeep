import type Lenis from "lenis";

declare global {
  interface Window {
    lenisScroller?: Lenis;
  }
}

export {};
