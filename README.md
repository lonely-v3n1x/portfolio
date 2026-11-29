# portfolio

Personal portfolio for **Yussif Sare** — Full-Stack & Systems Engineer in Accra, Ghana. Animated homepage for humans, plain `/pro` page for recruiters.

**Live:** [yussifsare.is-a.dev](https://yussifsare.is-a.dev)

![Homepage hero preview](public/preview.png)

Recruiters in a hurry: [skip to the plain pro page](https://yussifsare.is-a.dev/pro) — same data, zero animation.

## Routes

- `/` — SSR-rendered portfolio with Signal Constellation 2D Canvas, GSAP choreography, CSS Scroll-Driven progress bar, native `<dialog>` project specs, capability matrix, experience rail, and contact actions.
- `/pro` — zero-animation plain profile sharing the same single source of truth (`src/data/portfolio.ts`).

## Stack

Next.js 16 (App Router) + React 19 + TypeScript. GSAP + ScrollTrigger for motion choreography, custom DPR-capped 2D Canvas Signal Field (with `IntersectionObserver` / `visibilitychange` idle-sleep), modern CSS Scroll-Driven Animations, `content-visibility: auto`, and server-cached GitHub telemetry (`revalidate: 3600`).

## Run it

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Verification commands: `npm run typecheck`, `npm run lint`, `npm run build`.
