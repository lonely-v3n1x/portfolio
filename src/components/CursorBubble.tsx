"use client";

import { useEffect, useRef } from "react";
import { gsap, isReducedMotion } from "@/lib/motion";

export default function CursorBubble({ paused = false }: { paused?: boolean }) {
  const bubbleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bubbleRef.current;
    if (!el || paused || isReducedMotion()) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const tag = el.querySelector<HTMLElement>(".cursor-tag");
    let hovering = false;
    let shown = false;

    gsap.set(el, { autoAlpha: 0, scale: 0.55, xPercent: -50, yPercent: -50 });
    const moveX = gsap.quickTo(el, "x", { duration: 0.42, ease: "power3.out" });
    const moveY = gsap.quickTo(el, "y", { duration: 0.42, ease: "power3.out" });

    const setHot = (hot: boolean) => {
      gsap.to(el, {
        autoAlpha: 1,
        scale: hot ? 1 : 0.55,
        duration: hot ? 0.45 : 0.22,
        ease: hot ? "elastic.out(1, 0.5)" : "power2.out",
        overwrite: "auto",
      });
      el.classList.toggle("is-hot", hot);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      moveX(e.clientX + 12);
      moveY(e.clientY - 12);
      if (!shown) {
        shown = true;
        setHot(hovering);
      }
    };

    const onOver = (e: PointerEvent) => {
      if (!(e.target instanceof Element)) return;
      const label = e.target.closest<HTMLElement>("[data-cursor-label]")?.dataset.cursorLabel;
      if (tag) tag.textContent = label ?? "open";
      hovering = Boolean(label);
      if (shown) setHot(hovering);
    };

    const onOut = (e: PointerEvent) => {
      if (e.relatedTarget instanceof Element && e.relatedTarget.closest("[data-cursor-label]")) return;
      hovering = false;
      if (shown) setHot(false);
    };

    const hide = () => {
      shown = false;
      hovering = false;
      gsap.to(el, { autoAlpha: 0, duration: 0.2, overwrite: "auto" });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerout", onOut);
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      gsap.killTweensOf(el);
    };
  }, [paused]);

  if (paused) return null;

  return (
    <div aria-hidden="true" className="cursor-bubble" ref={bubbleRef}>
      <span className="cursor-reticle" />
      <span className="cursor-dot" />
      <span className="cursor-tag">open</span>
    </div>
  );
}
