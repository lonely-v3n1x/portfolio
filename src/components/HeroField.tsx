"use client";

import { useEffect, useRef } from "react";
import { getMood } from "@/lib/mood";
import { isReducedMotion } from "@/lib/motion";

interface Node3D { x: number; y: number; z: number; vx: number; vy: number; vz: number; r: number; tone: string; }
interface SonarRing { x: number; y: number; born: number; }

export default function HeroField({ paused = false }: { paused?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = isReducedMotion();
    const mood = getMood();
    const palette =
      mood.key === "dawn" ? ["#f3f0e8", "#4357ff", "#d8ff4f"]
        : mood.key === "dusk" ? ["#f3f0e8", "#ff3131", "#d8ff4f"]
          : ["#f3f0e8", "#d8ff4f", "#4357ff"];

    let w = 0, h = 0, dpr = 1, frame = 0, onScreen = true, scrollZoom = 0;
    const pointer = { x: -9999, y: -9999, active: false };
    const rings: SonarRing[] = [];
    let nodes: Node3D[] = [];

    const seed = () => {
      const count = w < 820 ? 60 : 112;
      nodes = Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
        const spread = 0.25 + Math.pow(Math.random(), 0.72) * 0.95;
        return {
          x: Math.cos(angle) * spread * w * 0.55,
          y: (Math.random() - 0.5) * h * 0.85,
          z: -220 + Math.random() * 440,
          vx: (Math.random() - 0.5) * 0.35 * mood.drift,
          vy: (Math.random() - 0.5) * 0.35 * mood.drift,
          vz: (Math.random() - 0.5) * 0.45 * mood.drift,
          r: 1.1 + Math.random() * 1.9,
          tone: palette[i % palette.length],
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      if (nodes.length === 0) seed();
    };

    const drawFrame = (now: number, animate: boolean) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const fov = 520 + scrollZoom * 180;
      const cx = w * 0.5 + (pointer.active ? (pointer.x - w * 0.5) * 0.04 : 0);
      const cy = h * 0.5 + (pointer.active ? (pointer.y - h * 0.5) * 0.04 : 0);
      const projected = nodes.map((n) => {
        if (animate) {
          n.x += n.vx; n.y += n.vy; n.z += n.vz;
          if (n.x < -w * 0.65 || n.x > w * 0.65) n.vx *= -1;
          if (n.y < -h * 0.55 || n.y > h * 0.55) n.vy *= -1;
          if (n.z < -240 || n.z > 240) n.vz *= -1;
        }
        const scale = fov / Math.max(120, fov + n.z);
        let sx = cx + n.x * scale;
        let sy = cy + n.y * scale;
        if (animate && pointer.active) {
          const dx = sx - pointer.x, dy = sy - pointer.y, dist = Math.hypot(dx, dy);
          if (dist > 1 && dist < 145) {
            const push = (1 - dist / 145) * 1.4;
            n.vx = (n.vx + (dx / dist) * push * 0.08) * 0.96;
            n.vy = (n.vy + (dy / dist) * push * 0.08) * 0.96;
            sx += (dx / dist) * push * 12;
            sy += (dy / dist) * push * 12;
          }
        }
        return { sx, sy, scale, tone: n.tone, r: n.r };
      });

      if (pointer.active) {
        ctx.lineWidth = 0.8;
        for (let i = 0; i < projected.length; i += 1) {
          const a = projected[i];
          if (Math.hypot(a.sx - pointer.x, a.sy - pointer.y) > 210) continue;
          for (let j = i + 1; j < projected.length; j += 1) {
            const b = projected[j];
            const d = Math.hypot(a.sx - b.sx, a.sy - b.sy);
            if (d < 128) {
              ctx.globalAlpha = (1 - d / 128) * 0.34 * mood.glow;
              ctx.strokeStyle = "#4357ff";
              ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke();
            }
          }
        }
      }

      ctx.globalCompositeOperation = "lighter";
      for (const p of projected) {
        ctx.globalAlpha = Math.min(0.95, 0.42 * p.scale * mood.glow);
        ctx.fillStyle = p.tone;
        ctx.beginPath(); ctx.arc(p.sx, p.sy, Math.max(0.7, p.r * p.scale), 0, Math.PI * 2); ctx.fill();
      }

      ctx.lineWidth = 1.4;
      for (let i = rings.length - 1; i >= 0; i -= 1) {
        const t = (now - rings[i].born) / 950;
        if (t >= 1) { rings.splice(i, 1); continue; }
        ctx.globalAlpha = (1 - t) * 0.72;
        ctx.strokeStyle = "#d8ff4f";
        ctx.beginPath(); ctx.arc(rings[i].x, rings[i].y, (1 - (1 - t) ** 3) * 180, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    const tick = (now: number) => { frame = requestAnimationFrame(tick); drawFrame(now, true); };
    const sync = () => {
      const live = !reduced && !paused && onScreen && !document.hidden;
      if (live && frame === 0) frame = requestAnimationFrame(tick);
      else if (!live && frame !== 0) { cancelAnimationFrame(frame); frame = 0; }
    };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top;
      pointer.active = pointer.y >= 0 && pointer.y <= r.height;
    };
    const onDown = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      if (x >= 0 && x <= r.width && y >= 0 && y <= r.height) {
        rings.push({ x, y, born: performance.now() });
        if (rings.length > 5) rings.shift();
      }
    };
    const onScroll = () => { scrollZoom = Math.min(1, window.scrollY / Math.max(1, window.innerHeight)); };

    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; sync(); }, { threshold: 0 });
    const ro = new ResizeObserver(() => { resize(); if (reduced || paused) drawFrame(performance.now(), false); });
    io.observe(canvas); ro.observe(canvas);
    resize(); drawFrame(performance.now(), false); sync();

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", sync);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      io.disconnect(); ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [paused]);

  return <canvas ref={canvasRef} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 0, pointerEvents: "none" }} />;
}
