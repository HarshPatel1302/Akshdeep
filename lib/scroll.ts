"use client";

/**
 * Smooth-scroll to section by id via Lenis when available (see SmoothScrollProvider).
 */
export function getLenis() {
  if (typeof window === "undefined") return undefined;
  return window.lenisScroller;
}

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;

  const headerOffset = 96;
  const lenis = getLenis();

  if (lenis) {
    lenis.scrollTo(el, { offset: -headerOffset, duration: 1.15, lerp: 0.12 });
    return;
  }

  const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
  window.scrollTo({ top, behavior: "smooth" });
}

export function scrollToTop() {
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(0, { duration: 1.1, lerp: 0.12 });
    return;
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}
