"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { PROJECTS, type Project, type ProjectCategory } from "@/data/portfolio";
import { gsap, isReducedMotion, useGSAP } from "@/lib/motion";

const CATEGORIES: Array<"All" | ProjectCategory> = ["All", "Production", "Systems", "CLI & IoT"];

function PreviewCard({ project, visible }: { project: Project | null; visible: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const card = cardRef.current;
    if (!card || isReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;
    gsap.set(card, { xPercent: -50, yPercent: -108, scale: 0.92, autoAlpha: 0 });
    const xTo = gsap.quickTo(card, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = gsap.quickTo(card, "y", { duration: 0.45, ease: "power3.out" });
    const onMove = (e: PointerEvent) => { xTo(e.clientX); yTo(e.clientY); };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useGSAP(() => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, { autoAlpha: visible ? 1 : 0, scale: visible ? 1 : 0.92, duration: 0.28, ease: "power3.out", overwrite: "auto" });
  }, [visible]);

  return (
    <div ref={cardRef} aria-hidden="true" className="preview-card">
      {project?.previewImage ? (
        <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 10" }}>
          <Image src={project.previewImage} alt={`${project.name} preview`} fill sizes="390px" style={{ objectFit: "cover" }} />
        </div>
      ) : project ? (
        <div style={{ padding: "1.15rem", display: "grid", gap: "0.6rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span className="kicker" style={{ color: "var(--acid)" }}>{project.genre}</span>
            <span className="kicker">{project.language}</span>
          </div>
          <p style={{ margin: 0, fontFamily: "var(--font-archivo-black)", fontSize: "1.2rem", textTransform: "uppercase" }}>{project.name}</p>
          <ul style={{ margin: 0, paddingLeft: "1rem", display: "grid", gap: "0.28rem", fontSize: "0.8rem", color: "var(--muted)" }}>
            {project.highlights.slice(0, 3).map((h) => <li key={h}>{h}</li>)}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

export default function SelectedWork({ starsByRepo }: { starsByRepo: Record<string, number> }) {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const [hovered, setHovered] = useState<Project | null>(null);
  const [previewOn, setPreviewOn] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visibleProjects = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected && !dialog.open) dialog.showModal();
    else if (!selected && dialog.open) dialog.close();
  }, [selected]);

  // Safari fallback for <dialog closedby="any"> light-dismiss
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    const onDown = (e: PointerEvent) => { pressedOutside = outside(e); };
    const onUp = (e: PointerEvent) => { if (pressedOutside && outside(e)) dialog.close(); };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => { dialog.removeEventListener("pointerdown", onDown); dialog.removeEventListener("pointerup", onUp); };
  }, []);

  return (
    <section id="quests" aria-labelledby="quests-heading" className="section section-defer">
      <header className="section__head">
        <div>
          <p className="kicker">02 / Selected Work — {PROJECTS.length} Builds</p>
          <h2 id="quests-heading" data-wipe className="display-h2">Selected<br /><span style={{ color: "var(--red)" }}>Work</span></h2>
        </div>
        <p className="section__head-copy">Shipped edge apps, native C99/AVX2 engines, and developer CLIs. Hover for specs or open details.</p>
      </header>

      <div className="filter-bar" role="group" aria-label="Filter projects by category">
        {CATEGORIES.map((cat) => (
          <button key={cat} type="button" className="filter-pill" aria-pressed={filter === cat} onClick={() => setFilter(cat)}>{cat}</button>
        ))}
      </div>

      <ul className="work-list">
        {visibleProjects.map((project) => {
          const stars = project.repoName ? starsByRepo[project.repoName] ?? project.stars ?? 0 : 0;
          const href = project.liveUrl ?? project.repoUrl;
          return (
            <li
              key={project.id}
              className="work-row"
              onMouseEnter={() => { setHovered(project); setPreviewOn(true); }}
              onMouseLeave={() => setPreviewOn(false)}
              onFocus={() => { setHovered(project); setPreviewOn(true); }}
              onBlur={() => setPreviewOn(false)}
            >
              <span className="kicker" style={{ color: "var(--faint)", paddingTop: "0.35rem" }}>{String(project.rank).padStart(2, "0")}</span>
              <div style={{ display: "grid", gap: "0.6rem" }}>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.55rem" }}>
                  <span className="kicker" style={{ color: "var(--cobalt)" }}>{project.genre}</span>
                  {project.liveUrl ? <span className="work-badge work-badge--live">Live ↗</span> : project.privateRepo ? <span className="work-badge work-badge--case">Case Study</span> : null}
                  {stars > 0 ? <span className="work-badge" style={{ color: "var(--acid)" }}>★ {stars}</span> : null}
                </div>
                <h3 className="work-row__title">
                  {href ? (
                    <a href={href} target="_blank" rel="noreferrer" data-cursor-label={project.liveUrl ? "live" : "repo"}>{project.name}</a>
                  ) : (
                    <button type="button" onClick={() => setSelected(project)} data-cursor-label="specs" style={{ textAlign: "left", padding: 0 }}>{project.name}</button>
                  )}
                </h3>
                <p style={{ maxWidth: "56ch", margin: 0, fontSize: "0.95rem", lineHeight: 1.55, color: "var(--muted)" }}>{project.description}</p>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.5rem" }}>
                  <span className="kicker" style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", marginRight: "0.35rem" }}>
                    <span aria-hidden="true" style={{ width: 8, height: 8, background: project.languageTone }} />
                    {project.language}
                  </span>
                  {project.stack.slice(0, 4).map((tech) => <span key={tech} className="tag-chip">{tech}</span>)}
                </div>
              </div>
              <div className="work-row__actions">
                <button type="button" className="pill-btn" data-cursor-label="specs" onClick={() => setSelected(project)} style={{ padding: "0.5em 0.95em", fontSize: "0.65rem" }}>Specs</button>
                {href ? <a href={href} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`} data-cursor-label={project.liveUrl ? "live" : "repo"} style={{ fontSize: "1.4rem", lineHeight: 1, padding: "0.25rem" }}>→</a> : null}
              </div>
            </li>
          );
        })}
      </ul>

      <PreviewCard project={hovered} visible={previewOn} />

      <dialog
        ref={dialogRef}
        className="work-sheet"
        aria-labelledby="work-sheet-title"
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={() => { if (dialogRef.current) dialogRef.current.returnValue = ""; setSelected(null); }}
      >
        {selected ? (
          <div style={{ display: "grid", gap: "1rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem" }}>
              <div>
                <p className="kicker" style={{ color: "var(--acid)" }}>{selected.genre} · {selected.language}</p>
                <h1 id="work-sheet-title" style={{ margin: "0.4rem 0 0", fontFamily: "var(--font-archivo-black)", fontSize: "clamp(1.5rem, 4vw, 2.1rem)", textTransform: "uppercase", lineHeight: 0.95 }}>{selected.name}</h1>
              </div>
              <form method="dialog">
                <button type="submit" value="close" aria-label="Close project details" className="pill-btn" style={{ padding: "0.45rem 0.85rem" }}>×</button>
              </form>
            </div>
            {selected.previewImage ? (
              <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 10", borderRadius: 10, overflow: "hidden", border: "1px solid var(--line)" }}>
                <Image src={selected.previewImage} alt={`${selected.name} screenshot`} fill sizes="(max-width: 640px) 100vw, 600px" style={{ objectFit: "cover" }} />
              </div>
            ) : null}
            <p style={{ margin: 0, fontSize: "0.95rem", lineHeight: 1.6, color: "var(--muted)" }}>{selected.description}</p>
            <div>
              <p className="kicker" style={{ marginBottom: "0.45rem" }}>Architecture &amp; Highlights</p>
              <ul style={{ margin: 0, paddingLeft: "1.15rem", display: "grid", gap: "0.38rem", fontSize: "0.9rem", lineHeight: 1.5 }}>
                {selected.highlights.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
              {selected.stack.map((tech) => <span key={tech} className="tag-chip">{tech}</span>)}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", paddingTop: "0.3rem" }}>
              {selected.liveUrl ? <a href={selected.liveUrl} target="_blank" rel="noreferrer" className="pill-btn pill-btn--solid">Open Live Site ↗</a> : null}
              {selected.repoUrl ? <a href={selected.repoUrl} target="_blank" rel="noreferrer" className="pill-btn pill-btn--cobalt">Open GitHub Repo →</a> : null}
              {selected.privateRepo && !selected.liveUrl ? <span className="kicker" style={{ alignSelf: "center" }}>Private repository · Walk-through on request</span> : null}
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
