"use client";

import { useEffect, useRef } from "react";
import { isReducedMotion } from "@/lib/motion";

const TRAIL_LIFE = 580;
const TRAIL_MAX = 14;
const HEADER_CLEAR = 72;

type TrailPoint = { x: number; y: number; t: number };

export default function TrailLayer({ paused = false }: { paused?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (paused || isReducedMotion()) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const acid = getComputedStyle(document.documentElement).getPropertyValue("--acid").trim() || "#d8ff4f";
    let dpr = 1;
    let scale = 1;
    let unitX = 1;
    let unitY = 1;
    let rectL = 0;
    let rectT = 0;
    let frame = 0;
    const trails = new Map<number, TrailPoint[]>();

    const measure = () => {
      const rect = canvas.getBoundingClientRect();
      rectL = rect.left;
      rectT = rect.top;
      unitX = rect.width > 0 ? canvas.width / rect.width : dpr * scale;
      unitY = rect.height > 0 ? canvas.height / rect.height : dpr * scale;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      scale = window.visualViewport?.scale ?? 1;
      canvas.width = Math.round(window.innerWidth * dpr * scale);
      canvas.height = Math.round(window.innerHeight * dpr * scale);
      measure();
    };

    const draw = (now: number) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "lighter";
      ctx.strokeStyle = acid;
      ctx.lineCap = "round";

      const unit = (unitX + unitY) / 2;
      for (const [id, points] of trails) {
        while (points.length > 0 && now - points[0].t > TRAIL_LIFE) points.shift();
        if (points.length === 0) {
          trails.delete(id);
          continue;
        }
        for (let i = 1; i < points.length; i += 1) {
          const prev = points[i - 1];
          const curr = points[i];
          if (prev.y < HEADER_CLEAR * unitY || curr.y < HEADER_CLEAR * unitY) continue;
          const age = (now - curr.t) / TRAIL_LIFE;
          if (age >= 1) continue;
          ctx.globalAlpha = (1 - age) * 0.58;
          ctx.lineWidth = (1.1 + (1 - age) * 2.5) * unit;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";

      // Idle-sleep: stop RAF completely once all trails have faded out
      if (trails.size > 0 && !document.hidden) {
        frame = requestAnimationFrame(draw);
      } else {
        frame = 0;
      }
    };

    const push = (id: number, clientX: number, clientY: number) => {
      const list = trails.get(id) ?? [];
      list.push({
        x: (clientX - rectL) * unitX,
        y: (clientY - rectT) * unitY,
        t: performance.now(),
      });
      if (list.length > TRAIL_MAX) list.shift();
      trails.set(id, list);
      if (frame === 0 && !document.hidden) frame = requestAnimationFrame(draw);
    };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "touch") push(e.pointerId, e.clientX, e.clientY);
    };
    const onTouch = (e: TouchEvent) => {
      for (const t of e.changedTouches) push(t.identifier, t.clientX, t.clientY);
    };

    resize();
    const vv = window.visualViewport;
    window.addEventListener("resize", resize);
    vv?.addEventListener("resize", resize);
    vv?.addEventListener("scroll", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });

    return () => {
      if (frame) cancelAnimationFrame(frame);
      trails.clear();
      window.removeEventListener("resize", resize);
      vv?.removeEventListener("resize", resize);
      vv?.removeEventListener("scroll", resize);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
    };
  }, [paused]);

  if (paused) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, zIndex: 200, pointerEvents: "none" }}
    />
  );
}
