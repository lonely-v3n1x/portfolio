"use client";

import type { RefObject } from "react";
import { gsap as gsapCore } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsapCore.registerPlugin(ScrollTrigger);
export { gsapCore as gsap, ScrollTrigger, useGSAP };
export const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&@/\\";

export function isReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function splitChars(el: HTMLElement): HTMLSpanElement[] {
  const text = el.textContent ?? "";
  el.textContent = "";
  return Array.from(text).map((ch) => {
    const span = document.createElement("span");
    span.style.display = "inline-block";
    span.textContent = ch === " " ? "\u00A0" : ch;
    el.appendChild(span);
    return span;
  });
}

function attachMagnetic(root: HTMLElement): () => void {
  const cleanups = gsapCore.utils.toArray<HTMLElement>("[data-magnetic]", root).map((el) => {
    const toX = gsapCore.quickTo(el, "x", { duration: 0.55, ease: "expo.out" });
    const toY = gsapCore.quickTo(el, "y", { duration: 0.55, ease: "expo.out" });
    let rect: DOMRect | null = null;
    let active = false;

    const measure = () => { rect = el.getBoundingClientRect(); };
    const release = () => { if (!active) return; active = false; rect = null; toX(0); toY(0); };
    const onEnter = (e: PointerEvent) => { if (e.pointerType !== "touch") { measure(); active = true; } };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" || !active) return;
      if (!rect) measure();
      if (!rect) return;
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const dist = Math.hypot(dx, dy);
      const strength = dist === 0 ? 0 : Math.max(0, 1 - dist / (Math.max(rect.width, rect.height) / 2 + 100));
      toX(dx * 0.28 * strength);
      toY(dy * 0.28 * strength);
    };
    const onScroll = () => { if (active) measure(); };

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", release);
    el.addEventListener("pointercancel", release);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", release);
      el.removeEventListener("pointercancel", release);
      window.removeEventListener("scroll", onScroll);
      gsapCore.killTweensOf(el);
      gsapCore.set(el, { clearProps: "transform,willChange" });
    };
  });
  return () => cleanups.forEach((fn) => fn());
}

function attachScramble(root: HTMLElement): () => void {
  const cleanups: Array<() => void> = [];
  for (const el of gsapCore.utils.toArray<HTMLElement>("[data-scramble]", root)) {
    const source = el.textContent ?? "";
    const chars = splitChars(el);
    if (chars.length === 0) continue;
    let tween: ReturnType<typeof gsapCore.to> | null = null;
    const play = () => {
      tween?.kill();
      const state = { t: 0 };
      tween = gsapCore.to(state, {
        t: 1,
        duration: 0.52,
        ease: "none",
        onUpdate: () => {
          for (let i = 0; i < chars.length; i += 1) {
            const local = gsapCore.utils.clamp(0, 1, (state.t - (i / chars.length) * 0.35) / 0.65);
            chars[i].textContent = local >= 1 ? source[i] : GLYPHS[(Math.random() * GLYPHS.length) | 0];
          }
        },
        onComplete: () => { for (let i = 0; i < chars.length; i += 1) chars[i].textContent = source[i]; },
      });
    };
    const onEnter = (e: PointerEvent) => { if (e.pointerType !== "touch") play(); };
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("focus", play);
    cleanups.push(() => {
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("focus", play);
      tween?.kill();
      el.textContent = source;
    });
  }
  return () => cleanups.forEach((fn) => fn());
}

function attachRipple(root: HTMLElement): () => void {
  const cleanups = gsapCore.utils.toArray<HTMLElement>("[data-ripple]", root).map((host) => {
    const onDown = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      const d = Math.max(Math.max(e.clientX - r.left, r.right - e.clientX), Math.max(e.clientY - r.top, r.bottom - e.clientY)) * 2;
      if (d < 32) return;
      const span = document.createElement("span");
      span.setAttribute("data-ripple-el", "");
      span.style.cssText = `position:absolute;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px;width:${d}px;height:${d}px;border-radius:50%;background:currentColor;pointer-events:none;will-change:transform,opacity`;
      host.appendChild(span);
      gsapCore.fromTo(span, { scale: 0, autoAlpha: 0.38 }, { scale: 1, autoAlpha: 0, duration: 0.62, ease: "power2.out", onComplete: () => span.remove() });
    };
    host.addEventListener("pointerdown", onDown);
    return () => {
      host.removeEventListener("pointerdown", onDown);
      host.querySelectorAll("[data-ripple-el]").forEach((n) => { gsapCore.killTweensOf(n); n.remove(); });
    };
  });
  return () => cleanups.forEach((fn) => fn());
}

/** Shared scroll reveals, wipes, ghost parallax, magnetic pull, scramble, and ripples. */
export function useMotionSuite(scope: RefObject<HTMLElement | null>): void {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const reveals = gsapCore.utils.toArray<HTMLElement>("[data-reveal]", root);
      if (isReducedMotion()) {
        gsapCore.set(reveals, { autoAlpha: 1, y: 0 });
        return;
      }
      if (reveals.length > 0) {
        gsapCore.set(reveals, { autoAlpha: 0, y: 24 });
        ScrollTrigger.batch(reveals, {
          start: "top 90%",
          once: true,
          onEnter: (batch) => gsapCore.to(batch, { autoAlpha: 1, y: 0, duration: 0.72, ease: "power3.out", stagger: 0.06, overwrite: true }),
        });
      }
      for (const h of gsapCore.utils.toArray<HTMLElement>("[data-wipe]", root)) {
        ScrollTrigger.create({
          trigger: h,
          start: "top 88%",
          once: true,
          refreshPriority: -1,
          onEnter: () => {
            gsapCore.fromTo(h, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.88, ease: "expo.out", onInterrupt: () => gsapCore.set(h, { clipPath: "inset(0% 0% 0% 0%)" }) });
          },
        });
      }
      for (const g of gsapCore.utils.toArray<HTMLElement>("[data-ghost]", root)) {
        gsapCore.fromTo(g, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: g.closest("section") ?? root, start: "top bottom", end: "bottom top", scrub: true } });
      }
      const mm = gsapCore.matchMedia();
      mm.add("(pointer: fine)", () => {
        const off = [attachMagnetic(root), attachScramble(root), attachRipple(root)];
        return () => off.forEach((fn) => fn());
      });
      return () => mm.revert();
    },
    { scope },
  );
}
