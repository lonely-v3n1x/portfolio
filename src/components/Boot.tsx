"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, isReducedMotion } from "@/lib/motion";

const BOOT_KEY = "ys-s03-booted";

export default function Boot() {
  const [visible, setVisible] = useState(true);
  const overlayRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const finish = useCallback(() => {
    try { sessionStorage.setItem(BOOT_KEY, "1"); } catch { /* ignore */ }
    setVisible(false);
  }, []);

  const dismiss = useCallback(() => {
    tlRef.current?.kill();
    const overlay = overlayRef.current;
    if (!overlay || isReducedMotion()) { finish(); return; }
    gsap.to(overlay, { yPercent: -100, duration: 0.42, ease: "expo.inOut", onComplete: finish });
  }, [finish]);

  useEffect(() => {
    let booted = false;
    try { booted = sessionStorage.getItem(BOOT_KEY) === "1"; } catch { booted = false; }
    if (booted || isReducedMotion()) {
      const raf = window.requestAnimationFrame(() => setVisible(false));
      return () => window.cancelAnimationFrame(raf);
    }

    const state = { v: 0 };
    const tl = gsap.timeline({ onComplete: dismiss });
    tlRef.current = tl;
    tl.to(state, {
      v: 100,
      duration: 0.65,
      ease: "power3.inOut",
      onUpdate: () => {
        if (counterRef.current) counterRef.current.textContent = String(Math.round(state.v)).padStart(3, "0");
        if (barRef.current) barRef.current.style.transform = `scaleX(${state.v / 100})`;
      },
    });
    return () => { tl.kill(); tlRef.current = null; };
  }, [dismiss]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      aria-label="Loading intro"
      style={{ position: "fixed", inset: 0, zIndex: 999, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "clamp(20px, 4vw, 48px)", background: "var(--night)", color: "var(--paper)" }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: "var(--font-archivo-black)", fontSize: 14, letterSpacing: "0.06em" }}>YUSSIF SARE</span>
        <span className="kicker" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          <span style={{ width: 8, height: 8, borderRadius: 999, background: "var(--acid)" }} />
          Accra Signal
        </span>
      </div>
      <div aria-hidden="true" style={{ display: "grid", gap: 16 }}>
        <span ref={counterRef} style={{ fontFamily: "var(--font-dm-mono)", fontSize: "clamp(76px, 20vw, 220px)", lineHeight: 0.82, letterSpacing: "-0.06em" }}>000</span>
        <span style={{ display: "block", height: 2, background: "var(--line)" }}>
          <span ref={barRef} style={{ display: "block", height: "100%", background: "var(--acid)", transform: "scaleX(0)", transformOrigin: "left center" }} />
        </span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span className="kicker">Web × Systems</span>
        <button type="button" className="pill-btn" onClick={dismiss}>Skip intro</button>
      </div>
    </div>
  );
}
