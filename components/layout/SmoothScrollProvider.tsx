"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      duration: 1.2,
      smoothWheel: true,
      autoRaf: false,
    });

    type LenisWindow = Window & {
      lenisScroller?: Lenis;
    };

    const win = window as LenisWindow;
    win.lenisScroller = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tickerCallback = (time: number): void => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
      delete win.lenisScroller;
      ScrollTrigger.refresh();
    };
  }, []);

  return <>{children}</>;
}
