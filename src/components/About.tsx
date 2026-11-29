"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { PROFILE } from "@/data/portfolio";
import { gsap, isReducedMotion, useGSAP } from "@/lib/motion";

interface AboutProps {
  publicRepos: number;
  followers: number;
  yearlyCommits: number;
}

export default function About({ publicRepos, followers, yearlyCommits }: AboutProps) {
  const frameRef = useRef<HTMLButtonElement>(null);
  const [scanning, setScanning] = useState(false);

  useGSAP(
    () => {
      const frame = frameRef.current;
      if (!frame || isReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;

      gsap.set(frame, { transformPerspective: 900 });
      const rx = gsap.quickTo(frame, "rotationX", { duration: 0.65, ease: "power3.out" });
      const ry = gsap.quickTo(frame, "rotationY", { duration: 0.65, ease: "power3.out" });

      const onMove = (e: PointerEvent) => {
        const r = frame.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        ry(px * 10);
        rx(-py * 10);
      };
      const onLeave = () => {
        rx(0);
        ry(0);
      };

      frame.addEventListener("pointermove", onMove, { passive: true });
      frame.addEventListener("pointerleave", onLeave);
      return () => {
        frame.removeEventListener("pointermove", onMove);
        frame.removeEventListener("pointerleave", onLeave);
        gsap.set(frame, { clearProps: "transform" });
      };
    },
    { scope: frameRef },
  );

  const replayScan = () => {
    setScanning(false);
    window.requestAnimationFrame(() => setScanning(true));
  };

  return (
    <section id="profile" aria-labelledby="profile-heading" className="section">
      <span aria-hidden="true" data-ghost className="ghost-num">
        01
      </span>

      <div className="about-grid" data-reveal>
        <figure style={{ margin: 0, display: "grid", gap: "0.85rem" }}>
          <button
            ref={frameRef}
            type="button"
            className="portrait-btn"
            onClick={replayScan}
            data-cursor-label="scan"
            aria-label="Replay the portrait scan line"
          >
            <Image
              src={PROFILE.avatarUrl}
              alt="Portrait of Yussif Sare, full-stack and systems engineer in Accra, Ghana"
              fill
              priority
              sizes="(min-width: 56rem) 38vw, 100vw"
              style={{ objectFit: "cover", filter: "grayscale(1) contrast(1.08)" }}
            />
            <span aria-hidden="true" className="portrait-grid" />
            <span
              aria-hidden="true"
              className={`portrait-scan${scanning ? " is-scanning" : ""}`}
              onAnimationEnd={() => setScanning(false)}
            />
            <span aria-hidden="true" className="portrait-bar">
              <span>Scan / Replay</span>
              <span style={{ color: "var(--acid)" }}>{PROFILE.username}</span>
            </span>
          </button>

          <figcaption className="kicker" style={{ display: "flex", justifyContent: "space-between", gap: "0.75rem" }}>
            <span>Portrait / 2026</span>
            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" style={{ color: "var(--paper)" }}>
              @{PROFILE.username}
            </a>
          </figcaption>
        </figure>

        <div style={{ display: "grid", gap: "clamp(1.6rem, 3.2vw, 2.35rem)" }}>
          <div>
            <p data-reveal className="kicker">
              01 / Profile
            </p>
            <h2 id="profile-heading" data-reveal data-wipe className="display-h2">
              Web <span style={{ color: "var(--red)" }}>×</span> Systems
              <br />
              From Accra
            </h2>
          </div>

          <p data-reveal style={{ maxWidth: "54ch", margin: 0, fontSize: "1rem", lineHeight: 1.65, color: "var(--muted)" }}>
            {PROFILE.bio}
          </p>

          <dl data-reveal className="telemetry-grid">
            {[
              { label: "Public repos", value: publicRepos },
              { label: "Commits / yr", value: `${yearlyCommits}+` },
              { label: "Followers", value: followers },
            ].map((stat) => (
              <div key={stat.label} className="telemetry-cell">
                <dt className="kicker">{stat.label}</dt>
                <dd className="telemetry-val">{String(stat.value).padStart(2, "0")}</dd>
              </div>
            ))}
          </dl>

          <ul data-reveal className="facts-list">
            {[
              { label: "Base", value: PROFILE.location, tone: "var(--acid)" },
              { label: "Focus", value: PROFILE.role, tone: "var(--cobalt)" },
              { label: "Status", value: "Open to work · Remote / Accra", tone: "var(--red)" },
            ].map((fact) => (
              <li key={fact.label}>
                <span style={{ minWidth: "5.2rem", color: fact.tone }}>{fact.label}</span>
                <span aria-hidden="true" style={{ color: "var(--faint)" }}>
                  —
                </span>
                <span>{fact.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
