import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CAPABILITIES,
  CERTIFICATIONS,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  getGitHubSnapshot,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Profile",
  description:
    "Yussif Sare — Full-Stack & Systems Engineer. Zero-animation plain profile, selected work, experience, and skills.",
};

export default async function ProPage() {
  const snapshot = await getGitHubSnapshot();

  return (
    <>
      <header className="site-header">
        <nav className="site-nav" aria-label="Primary">
          <Link href="/" className="site-nav__brand">
            YS
          </Link>
          <div className="site-nav__links">
            <Link href="/" className="site-nav__pro">
              ← Animated site
            </Link>
            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={`mailto:${PROFILE.email}`}>Email</a>
          </div>
        </nav>
      </header>

      <main className="pro-main">
        {/* Intro */}
        <section style={{ paddingBottom: "2.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}>
            <Image
              src={PROFILE.avatarUrl}
              alt="Portrait of Yussif Sare"
              width={120}
              height={120}
              priority
              style={{
                width: 112,
                height: 112,
                objectFit: "cover",
                borderRadius: "50%",
                border: "2px solid var(--line)",
                filter: "grayscale(1) contrast(1.08)",
              }}
            />
            <div>
              <p className="kicker" style={{ color: "var(--acid)" }}>
                @{PROFILE.username} · {PROFILE.location}
              </p>
              <h1
                style={{
                  margin: "0.35rem 0 0",
                  fontFamily: "var(--font-archivo-black)",
                  fontSize: "clamp(2.25rem, 6vw, 4rem)",
                  lineHeight: 0.95,
                  letterSpacing: "-0.03em",
                  textTransform: "uppercase",
                }}
              >
                {PROFILE.name}
              </h1>
              <p className="kicker" style={{ marginTop: "0.45rem" }}>
                {PROFILE.role} · {snapshot.publicRepos} public repos · {snapshot.followers} followers
              </p>
            </div>
          </div>

          <p style={{ margin: "1.5rem 0 0", maxWidth: "60ch", fontSize: "1rem", lineHeight: 1.65, color: "var(--muted)" }}>
            {PROFILE.bio}
          </p>
        </section>

        {/* Selected Work */}
        <section id="work" className="pro-section">
          <p className="kicker">01 / Selected Work — {PROJECTS.length} builds</p>
          <h2 className="display-h2" style={{ fontSize: "clamp(1.85rem, 5vw, 3.25rem)", marginBottom: "1rem" }}>
            Selected <span style={{ color: "var(--red)" }}>Work</span>
          </h2>

          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {PROJECTS.map((project) => {
              const stars = project.repoName
                ? snapshot.starsByRepo[project.repoName] ?? project.stars ?? 0
                : 0;
              const href = project.liveUrl ?? project.repoUrl;

              return (
                <li key={project.id} className="pro-item">
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "0.75rem" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                      <span className="kicker" style={{ color: "var(--faint)" }}>
                        {String(project.rank).padStart(2, "0")}
                      </span>
                      <h3 style={{ margin: 0, fontFamily: "var(--font-archivo-black)", fontSize: "1.35rem", textTransform: "uppercase" }}>
                        {href ? (
                          <a href={href} target="_blank" rel="noreferrer">
                            {project.name} ↗
                          </a>
                        ) : (
                          project.name
                        )}
                      </h3>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                      <span className="kicker" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
                        <span aria-hidden="true" style={{ width: 8, height: 8, background: project.languageTone }} />
                        {project.language}
                      </span>
                      {stars > 0 ? <span className="kicker" style={{ color: "var(--acid)" }}>★ {stars}</span> : null}
                    </div>
                  </div>

                  <p style={{ margin: 0, maxWidth: "64ch", fontSize: "0.95rem", lineHeight: 1.55, color: "var(--muted)" }}>
                    {project.description}
                  </p>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    {project.stack.map((tech) => (
                      <span key={tech} className="tag-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Experience & Education */}
        <section id="experience" className="pro-section">
          <p className="kicker">02 / Experience &amp; Education — {EXPERIENCE.length} entries</p>
          <h2 className="display-h2" style={{ fontSize: "clamp(1.85rem, 5vw, 3.25rem)", marginBottom: "1rem" }}>
            Experience
          </h2>

          <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {EXPERIENCE.map((entry) => (
              <li key={entry.id} className="pro-item">
                <p className="kicker" style={{ color: entry.active ? "var(--acid)" : "var(--red)" }}>
                  {entry.period} · {entry.meta}
                </p>
                <h3 style={{ margin: 0, fontFamily: "var(--font-archivo-black)", fontSize: "1.25rem", textTransform: "uppercase" }}>
                  {entry.title}
                </h3>
                <p style={{ margin: 0, maxWidth: "62ch", fontSize: "0.95rem", lineHeight: 1.55, color: "var(--muted)" }}>
                  {entry.note}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {entry.tags.map((tag) => (
                    <span key={tag} className="tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Skills & Certifications */}
        <section id="skills" className="pro-section">
          <p className="kicker">03 / Capabilities &amp; Certifications</p>
          <h2 className="display-h2" style={{ fontSize: "clamp(1.85rem, 5vw, 3.25rem)", marginBottom: "1.5rem" }}>
            Skills
          </h2>

          <div className="arsenal-grid">
            {CAPABILITIES.map((group) => (
              <article key={group.code} className="arsenal-card">
                <span className="kicker" style={{ color: "var(--acid)" }}>
                  {group.code} / {group.title}
                </span>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                  {group.items.map((item) => (
                    <span key={item} className="tag-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: "1.75rem" }}>
            <p className="kicker" style={{ marginBottom: "0.65rem" }}>
              Certifications
            </p>
            <ul style={{ margin: 0, paddingLeft: "1.15rem", color: "var(--muted)", fontSize: "0.95rem" }}>
              {CERTIFICATIONS.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
          </div>
        </section>

        <footer className="pro-section" style={{ textAlign: "center" }}>
          <p className="kicker">
            {PROFILE.name} ·{" "}
            <a href={`mailto:${PROFILE.email}`} style={{ color: "var(--paper)" }}>
              {PROFILE.email}
            </a>{" "}
            ·{" "}
            <Link href="/" style={{ color: "var(--acid)" }}>
              Back to animated portfolio
            </Link>
          </p>
        </footer>
      </main>
    </>
  );
}
