"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Native scroll only: Lenis smoothing was removed per owner request.
gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Recompute trigger positions once content + fonts settle
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 350);
    return () => window.clearTimeout(refresh);
  }, []);

  return <div className="smooth-scroll-wrapper">{children}</div>;
}
