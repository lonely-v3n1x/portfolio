"use client";

import { useEffect, useRef, useState } from "react";
import type { GitHubSnapshot } from "@/data/portfolio";
import { useMotionSuite } from "@/lib/motion";
import Boot from "./Boot";
import Header from "./Header";
import Hero from "./Hero";
import About from "./About";
import SelectedWork from "./SelectedWork";
import Arsenal from "./Arsenal";
import Experience from "./Experience";
import { Contact } from "./Contact";
import TrailLayer from "./TrailLayer";
import CursorBubble from "./CursorBubble";

export default function PortfolioShell({ snapshot }: { snapshot: GitHubSnapshot }) {
  const shellRef = useRef<HTMLDivElement>(null);
  const [motionPaused, setMotionPaused] = useState(false);

  useMotionSuite(shellRef);

  // Fallback only for browsers lacking CSS Scroll-Driven Animations
  useEffect(() => {
    if (CSS.supports("animation-timeline", "scroll()")) return;
    const bar = document.querySelector<HTMLElement>(".scroll-progress");
    if (!bar) return;

    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${pct})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={shellRef}>
      <Boot />
      <CursorBubble paused={motionPaused} />
      <TrailLayer paused={motionPaused} />
      <Header
        paused={motionPaused}
        onToggleMotion={() => setMotionPaused((prev) => !prev)}
      />
      <main>
        <Hero paused={motionPaused} />
        <About
          publicRepos={snapshot.publicRepos}
          followers={snapshot.followers}
          yearlyCommits={snapshot.yearlyCommits}
        />
        <SelectedWork starsByRepo={snapshot.starsByRepo} />
        <Arsenal />
        <Experience />
        <Contact />
      </main>
    </div>
  );
}
