"use client";

import { useEffect, useRef, useState } from "react";
import { isReducedMotion } from "@/lib/animations";

const DPR_CAP = 2;
const TRAIL_LIFE = 650;
const TRAIL_MAX = 16;
const HEADER_CLEAR = 76;

type TrailPoint = { x: number; y: number; t: number };

export default function TrailLayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (isReducedMotion()) return;
    const raf = window.requestAnimationFrame(() => setEnabled(true));
    return () => window.cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const style = getComputedStyle(document.documentElement);
    const acid = style.getPropertyValue("--acid").trim() || "#d8ff4f";

    let w = 0;
    let h = 0;
    let dpr = 1;
    let scale = 1;
    let unitX = 1;
    let unitY = 1;
    let rectL = 0;
    let rectT = 0;
    let frame = 0;
    const trails = new Map<number, TrailPoint[]>();

    // Map event client coords into canvas backing-store pixels via the
    // canvas's MEASURED rect. clientX/Y and a fixed canvas already share a
    // coordinate space, so re-applying visualViewport.scale here (as before)
    // double-counts zoom and throws the trail off the pointer. Measuring the
    // rect self-calibrates under page zoom, pinch zoom, and display scaling.
    const measure = (): void => {
      const rect = canvas.getBoundingClientRect();
      rectL = rect.left;
      rectT = rect.top;
      unitX = rect.width > 0 ? canvas.width / rect.width : dpr * scale;
      unitY = rect.height > 0 ? canvas.height / rect.height : dpr * scale;
    };

    const toCanvas = (clientX: number, clientY: number): { x: number; y: number } => ({
      x: (clientX - rectL) * unitX,
      y: (clientY - rectT) * unitY,
    });

    const resize = (): void => {
      const vv = window.visualViewport;
      const nextScale = vv?.scale ?? 1;
      const nextDpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      if (
        nextW === w &&
        nextH === h &&
        nextDpr === dpr &&
        nextScale === scale &&
        canvas.width > 0
      ) {
        measure();
        return;
      }
      dpr = nextDpr;
      scale = nextScale;
      w = nextW;
      h = nextH;
      canvas.width = Math.round(w * dpr * scale);
      canvas.height = Math.round(h * dpr * scale);
      measure();
    };

    const push = (id: number, x: number, y: number): void => {
      let trail = trails.get(id);
      if (!trail) {
        trail = [];
        trails.set(id, trail);
      }
      trail.push({ x, y, t: performance.now() });
      while (trail.length > TRAIL_MAX) trail.shift();
      if (frame === 0 && !document.hidden) {
        frame = requestAnimationFrame(tick);
      }
    };

    const draw = (time: number): void => {
      // Points are already in backing-store pixels (see toCanvas), so draw
      // with an identity transform over the full backing store.
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "lighter";
      ctx.strokeStyle = acid;
      ctx.lineCap = "round";
      const unit = (unitX + unitY) / 2;
      for (const points of trails.values()) {
        for (let i = 1; i < points.length; i += 1) {
          const prev = points[i - 1];
          const curr = points[i];
          if (prev.y < HEADER_CLEAR * unitY || curr.y < HEADER_CLEAR * unitY) continue;
          const age = (time - curr.t) / TRAIL_LIFE;
          if (age >= 1) continue;
          ctx.globalAlpha = (1 - age) * 0.6;
          ctx.lineWidth = (1.2 + (1 - age) * 2.8) * unit;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      for (const [id, points] of trails) {
        while (points.length > 0 && time - points[0].t > TRAIL_LIFE) points.shift();
        if (points.length === 0) trails.delete(id);
      }
    };

    const tick = (time: number): void => {
      if (!document.hidden) draw(time);
      if (trails.size > 0 && !document.hidden) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
      }
    };

    const onTouchStart = (event: TouchEvent): void => {
      for (const touch of event.changedTouches) {
        const at = toCanvas(touch.clientX, touch.clientY);
        push(touch.identifier, at.x, at.y);
      }
    };
    const onTouchMove = (event: TouchEvent): void => {
      for (const touch of event.changedTouches) {
        const at = toCanvas(touch.clientX, touch.clientY);
        push(touch.identifier, at.x, at.y);
      }
    };
    const onTouchEnd = (event: TouchEvent): void => {
      for (const touch of event.changedTouches) {
        const trail = trails.get(touch.identifier);
        if (trail) push(touch.identifier, trail[trail.length - 1].x, trail[trail.length - 1].y);
      }
    };

    const onPointerDown = (event: PointerEvent): void => {
      if (event.pointerType === "touch") return;
      const at = toCanvas(event.clientX, event.clientY);
      push(event.pointerId, at.x, at.y);
    };
    const onPointerMove = (event: PointerEvent): void => {
      if (event.pointerType === "touch") return;
      const at = toCanvas(event.clientX, event.clientY);
      push(event.pointerId, at.x, at.y);
    };

    resize();
    const vv = window.visualViewport;
    window.addEventListener("resize", resize);
    vv?.addEventListener("resize", resize);
    vv?.addEventListener("scroll", resize);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      frame = 0;
      trails.clear();
      window.removeEventListener("resize", resize);
      vv?.removeEventListener("resize", resize);
      vv?.removeEventListener("scroll", resize);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        pointerEvents: "none",
      }}
    />
  );
}
