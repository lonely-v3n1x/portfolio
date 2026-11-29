"use client";

import { useState } from "react";
import Link from "next/link";
import { PROFILE } from "@/data/portfolio";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="section section-defer">
      <div style={{ maxWidth: "54rem", margin: "0 auto", textAlign: "center" }}>
        <p data-reveal className="kicker" style={{ marginBottom: "0.85rem" }}>
          05 / Contact
        </p>
        <h2
          id="contact-heading"
          data-wipe
          style={{
            margin: "0 0 1rem",
            fontFamily: "var(--font-archivo-black)",
            fontSize: "clamp(2.6rem, 8vw, 5.25rem)",
            lineHeight: 0.88,
            letterSpacing: "-0.025em",
            textTransform: "uppercase",
          }}
        >
          Send A Signal
        </h2>
        <p style={{ margin: "0 auto", maxWidth: "46ch", fontFamily: "var(--font-dm-mono)", fontSize: "0.9rem", lineHeight: 1.65, color: "var(--muted)" }}>
          Open to frontend, full-stack, and systems engineering roles — remote or Accra.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.85rem", marginTop: "2.25rem" }}>
          <a
            href={`mailto:${PROFILE.email}?subject=Hello%20Yussif`}
            data-magnetic
            data-ripple
            data-cursor-label="email"
            className="pill-btn pill-btn--red"
          >
            Email Me
          </a>

          <button
            type="button"
            onClick={copyEmail}
            data-magnetic
            data-ripple
            data-cursor-label="copy"
            className="pill-btn"
          >
            {copied ? "Copied ✓" : PROFILE.email}
          </button>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic
            data-cursor-label="github"
            className="pill-btn pill-btn--cobalt"
          >
            GitHub
          </a>

          <Link
            href="/pro"
            data-magnetic
            data-cursor-label="plain cv"
            className="pill-btn"
          >
            Recruiter /pro
          </Link>
        </div>

        <div style={{ marginTop: "3.25rem" }}>
          <a href="#top" data-magnetic data-ripple className="pill-btn">
            ↑ Back to Top
          </a>
        </div>
      </div>
    </section>
  );
}
