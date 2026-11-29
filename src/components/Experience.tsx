"use client";

import { useRef } from "react";
import { EXPERIENCE } from "@/data/portfolio";
import { gsap, isReducedMotion, useGSAP } from "@/lib/motion";

export default function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const list = listRef.current;
      const line = lineRef.current;
      if (!list || !line || isReducedMotion()) return;

      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: list, start: "top 80%", end: "bottom 65%", scrub: true },
        },
      );
    },
    { scope: listRef },
  );

  return (
    <section id="experience" aria-labelledby="experience-heading" className="section section-defer">
      <span aria-hidden="true" data-ghost className="ghost-num">
        03
      </span>

      <header className="section__head">
        <div>
          <p className="kicker">04 / Experience — {EXPERIENCE.length} entries</p>
          <h2 id="experience-heading" data-wipe className="display-h2">
            The <span style={{ color: "var(--red)" }}>Long</span>
            <br />
            Way Round
          </h2>
        </div>
        <p className="section__head-copy">
          Internships, AI data annotation, university systems, and shipped production work.
        </p>
      </header>

      <div className="exp-wrap">
        <span aria-hidden="true" className="exp-rail">
          <span ref={lineRef} className="exp-rail-fill" />
        </span>

        <ol ref={listRef} className="exp-list">
          {EXPERIENCE.map((entry) => (
            <li key={entry.id} data-reveal className="exp-row">
              <span
                aria-hidden="true"
                className={`exp-node${entry.active ? " exp-node--active" : ""}`}
              />

              <p className="exp-meta" style={{ margin: 0, color: entry.active ? "var(--muted)" : "var(--faint)" }}>
                <span style={{ color: entry.active ? "var(--acid)" : "var(--paper)" }}>
                  {entry.period}
                </span>
                <span>{entry.meta}</span>
              </p>

              <div style={{ display: "grid", gap: "0.75rem" }}>
                <h3
                  style={{
                    margin: 0,
                    fontFamily: "var(--font-archivo-black)",
                    fontSize: "clamp(1.25rem, 3vw, 2.15rem)",
                    lineHeight: 0.98,
                    letterSpacing: "-0.02em",
                    textTransform: "uppercase",
                  }}
                >
                  {entry.title}
                </h3>
                <p style={{ maxWidth: "54ch", margin: 0, fontSize: "0.95rem", lineHeight: 1.6, color: "var(--muted)" }}>
                  {entry.note}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                  {entry.tags.map((tag) => (
                    <span key={tag} className="tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
