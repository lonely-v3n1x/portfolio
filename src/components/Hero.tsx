"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { GLYPHS, gsap, isReducedMotion, splitChars, useGSAP } from "@/lib/motion";
import { getMood } from "@/lib/mood";
import HeroField from "./HeroField";
import Ticker from "./Ticker";

const formatAccra = () =>
  `${new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Accra", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date())} GMT`;

export default function Hero({ paused = false }: { paused?: boolean }) {
  const rootRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [moodLabel, setMoodLabel] = useState<string | null>(null);
  const [accraTime, setAccraTime] = useState("");

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setMoodLabel(getMood().label);
      setAccraTime(formatAccra());
    });
    const timer = window.setInterval(() => setAccraTime(formatAccra()), 30000);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearInterval(timer);
    };
  }, []);

  useGSAP(
    () => {
      const root = rootRef.current, title = titleRef.current;
      if (!root || !title || paused || isReducedMotion()) return;

      const source = Array.from(title.textContent ?? "").map((c) => (c === " " ? "\u00A0" : c));
      const chars = splitChars(title);
      const reveals = gsap.utils.toArray<HTMLElement>("[data-hero-reveal]", root);

      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .from(chars, { yPercent: 115, rotateX: -45, opacity: 0, duration: 0.95, stagger: 0.028, transformOrigin: "50% 100%" })
        .from(reveals, { y: 22, opacity: 0, duration: 0.72, stagger: 0.06 }, "-=0.55");

      const pushers = chars.map((ch) => ({
        x: gsap.quickTo(ch, "x", { duration: 0.75, ease: "power3.out" }),
        y: gsap.quickTo(ch, "y", { duration: 0.75, ease: "power3.out" }),
      }));
      let rects = chars.map((ch) => ch.getBoundingClientRect());
      const measure = () => { rects = chars.map((ch) => ch.getBoundingClientRect()); };

      const onPointerMove = (e: PointerEvent) => {
        if (e.pointerType === "touch") return;
        for (let i = 0; i < chars.length; i += 1) {
          const r = rects[i];
          if (!r) continue;
          const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
          const dist = Math.hypot(dx, dy) || 1;
          const force = Math.max(0, 1 - dist / 200) ** 2 * 48;
          pushers[i].x((dx / dist) * force);
          pushers[i].y((dy / dist) * force);
        }
      };
      const onReset = () => pushers.forEach((p) => { p.x(0); p.y(0); });

      let scrambleTween: gsap.core.Tween | null = null;
      const onScramble = () => {
        scrambleTween?.kill();
        const state = { t: 0 };
        scrambleTween = gsap.to(state, {
          t: 1,
          duration: 0.78,
          ease: "none",
          onUpdate: () => {
            for (let i = 0; i < chars.length; i += 1) {
              const local = gsap.utils.clamp(0, 1, (state.t - (i / chars.length) * 0.4) / 0.6);
              chars[i].textContent = local >= 1 ? source[i] : GLYPHS[(Math.random() * GLYPHS.length) | 0];
            }
          },
          onComplete: () => { for (let i = 0; i < chars.length; i += 1) chars[i].textContent = source[i]; },
        });
      };

      const skewTo = gsap.quickTo(title, "skewX", { duration: 0.55, ease: "power3.out" });
      let lastY = window.scrollY, lastAt = performance.now(), settle = 0;
      const onScroll = () => {
        measure();
        if (title.getBoundingClientRect().bottom < 0) return;
        const now = performance.now(), y = window.scrollY;
        skewTo(gsap.utils.clamp(-6, 6, ((y - lastY) / Math.max(now - lastAt, 8)) * 10));
        lastY = y; lastAt = now;
        window.clearTimeout(settle);
        settle = window.setTimeout(() => skewTo(0), 130);
      };

      root.addEventListener("pointermove", onPointerMove, { passive: true });
      root.addEventListener("pointerleave", onReset);
      title.addEventListener("pointerdown", onScramble);
      window.addEventListener("resize", measure);
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => {
        root.removeEventListener("pointermove", onPointerMove);
        root.removeEventListener("pointerleave", onReset);
        title.removeEventListener("pointerdown", onScramble);
        window.removeEventListener("resize", measure);
        window.removeEventListener("scroll", onScroll);
        window.clearTimeout(settle);
        scrambleTween?.kill();
        title.textContent = source.join("");
        gsap.set(title, { clearProps: "transform,willChange" });
      };
    },
    { scope: rootRef, dependencies: [paused] },
  );

  return (
    <>
      <section id="top" className="hero" ref={rootRef}>
        <HeroField paused={paused} />
        <div className="hero__grid" aria-hidden="true" />
        <div className="hero__inner">
          <div className="hero__meta">
            <span className="hero__meta-group" data-hero-reveal>
              <i className="hero__dot" />
              <span>Accra, Ghana</span>
              {accraTime ? <span style={{ color: "var(--acid)" }}>· {accraTime}</span> : null}
            </span>
            <span className="hero__meta-group" data-hero-reveal>
              <span className={`fft-bars${paused ? " is-paused" : ""}`} aria-hidden="true"><span /><span /><span /><span /><span /></span>
              <span>Web × Systems</span>
            </span>
            {moodLabel ? <span data-hero-reveal style={{ color: "var(--muted)" }}>— {moodLabel}</span> : null}
          </div>

          <h1 className="hero__title" ref={titleRef} aria-label="Yussif Sare">YUSSIF SARE</h1>
          <p className="hero__tagline" data-hero-reveal>
            Full-stack web &amp; systems engineer — <em>shipping edge apps on Cloudflare and real-time C99 / ONNX / WASM software.</em>
          </p>

          <div className="hero__actions">
            <a className="pill-btn pill-btn--solid" data-hero-reveal data-magnetic data-ripple data-cursor-label="work" href="#quests">See the work</a>
            <a className="pill-btn" data-hero-reveal data-magnetic data-ripple data-cursor-label="signal" href="#contact">Start a project</a>
            <Link className="pill-btn pill-btn--cobalt" data-hero-reveal data-magnetic data-cursor-label="plain cv" href="/pro">Plain /pro →</Link>
          </div>
        </div>

        <a className="hero__cue" data-hero-reveal href="#quests" aria-label="Scroll to selected work">
          <span className="hero__cue-track"><span className={`hero__cue-dot${paused ? " is-paused" : ""}`} /></span>
          Scroll
        </a>
      </section>
      <Ticker paused={paused} />
    </>
  );
}
