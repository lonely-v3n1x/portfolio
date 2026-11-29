import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { staticProfile, selectedWorkRepos } from "@/data/github";
import PrintButton from "@/components/PrintButton";

const MUTED = "color-mix(in srgb, var(--paper) 54%, transparent)";
const FAINT = "color-mix(in srgb, var(--paper) 40%, transparent)";

const kickerStyle = {
  margin: 0,
  fontFamily: "var(--font-dm-mono)",
  fontSize: "0.65rem",
  letterSpacing: "0.18em",
  textTransform: "uppercase" as const,
  color: MUTED,
};

const h2Style = {
  margin: 0,
  fontFamily: "var(--font-archivo-black)",
  fontSize: "clamp(1.35rem, 3vw, 1.9rem)",
  lineHeight: 0.95,
  letterSpacing: "-0.025em",
  textTransform: "uppercase" as const,
};

const h3Style = {
  margin: 0,
  fontFamily: "var(--font-archivo-black)",
  fontSize: "clamp(1rem, 2vw, 1.2rem)",
  lineHeight: 1.05,
  letterSpacing: "-0.02em",
  textTransform: "uppercase" as const,
  color: "var(--paper)",
};

const noteStyle = {
  maxWidth: "60ch",
  margin: 0,
  fontSize: "0.84rem",
  lineHeight: 1.5,
  color: MUTED,
};

const tagStyle = {
  padding: "0.2rem 0.45rem",
  border: "1px solid var(--line)",
  fontFamily: "var(--font-dm-mono)",
  fontSize: "0.6rem",
  letterSpacing: "0.12em",
  textTransform: "uppercase" as const,
  color: MUTED,
};

const EXPERIENCE_ITEMS = [
  {
    id: "revelo",
    period: "2026",
    sub: " — Intern",
    title: "Software Intern",
    note: "Revelo Integrities Technology, Accra — Aug to Oct 2026. Building internal engineering tools; project details confidential under NDA.",
    tags: ["Internship", "Internal Tools", "NDA"],
  },
  {
    id: "datamaker",
    period: "2024 — 2025",
    sub: " · Ghana",
    title: "AI Data Annotator",
    note: "Datamaker Ghana, Jun 2024 to Dec 2025. Bounding boxes, segmentation, and difficult PCD 3D labelling for ML training data — certified.",
    tags: ["ML Data", "3D PCD", "Certified"],
  },
  {
    id: "atu",
    period: "2025 — 2028",
    sub: " — ATU · Level 300",
    title: "Web Development",
    note: "Accra Technical University. Semesters of broken layouts, semantically nested everything, and the lesson that structure has to come before style ever touches it.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "cli",
    period: "2020",
    sub: " — Terminal",
    title: "First CLI Contact",
    note: "The first time a terminal actually answered back. Git, npm, remote deploys by command line — and a 2am build failure I had absolutely not earned yet.",
    tags: ["Bash", "Git", "npm"],
  },
  {
    id: "season-01",
    period: "2024",
    sub: " — Season 01",
    title: "Frontend Motion",
    note: "Where static layouts stopped being enough. GSAP timelines, scroll-linked sequences, easing discipline — and the rule that every one of them dies for reduced motion.",
    tags: ["GSAP", "ScrollTrigger", "Motion"],
  },
  {
    id: "open",
    period: "2026",
    sub: " — Now",
    title: "Open For Work",
    note: "Looking for frontend, full-stack, or systems roles where craft counts: motion, accessibility, and a team that reads the brief twice before shipping once.",
    tags: ["Available", "Remote", "Full-Stack"],
  },
];

function SkillsGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <section
      style={{
        padding: "1.1rem 0",
        background: "var(--night)",
        color: "var(--paper)",
        borderTop: "1px solid var(--line)",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "clamp(6.5rem, 16vw, 10rem) minmax(0, 1fr)",
          gap: "0.75rem 1.25rem",
          alignItems: "baseline",
        }}
      >
        <h2
          style={{
            margin: 0,
            fontFamily: "var(--font-archivo-black)",
            fontSize: "1rem",
            lineHeight: 1.1,
            letterSpacing: "-0.015em",
            textTransform: "uppercase",
          }}
        >
          {title}
        </h2>
        <ul
          style={{
            listStyle: "none",
            margin: 0,
            padding: 0,
            display: "flex",
            flexWrap: "wrap",
            gap: "0.45rem",
          }}
        >
          {items.map((name) => (
            <li
              key={name}
              style={{
                padding: "0.28rem 0.6rem",
                border: "1px solid var(--line)",
                fontFamily: "var(--font-dm-mono)",
                fontSize: "0.78rem",
                letterSpacing: "-0.01em",
                color: "var(--paper)",
              }}
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export const metadata: Metadata = {
  title: "Profile",
  description: "Yussif Sare — Full-Stack & Systems Developer. Profile, selected work, experience, and skills.",
};

export default function ProPage() {
  return (
    <>
      <header
        className="pro-no-print"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          background: "var(--night)",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <nav
          style={{
            padding: "0.65rem clamp(1rem, 4vw, 2rem)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            maxWidth: "56rem",
            margin: "0 auto",
          }}
        >
          <Link
            href="/"
            style={{
              fontFamily: "var(--font-archivo-black)",
              fontSize: "1.15rem",
              textDecoration: "none",
              color: "var(--paper)",
            }}
          >
            YS
          </Link>
          <div style={{ display: "flex", gap: "1.25rem", alignItems: "center" }}>
            <Link
              href="/"
              style={{
                fontFamily: "var(--font-dm-mono)",
                fontSize: "0.66rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--night)",
                background: "var(--acid)",
                borderRadius: 999,
                padding: "0.4rem 0.85rem",
                textDecoration: "none",
              }}
            >
              ← Main site
            </Link>
            <a
              href="https://github.com/lonely-v3n1x"
              target="_blank"
              rel="noreferrer"
              style={{
                fontFamily: "var(--font-dm-mono)",
                fontSize: "0.66rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--paper)",
              }}
            >
              GitHub
            </a>
            <PrintButton />
          </div>
        </nav>
      </header>

      <main
        className="pro-print-main"
        style={{
          maxWidth: "56rem",
          margin: "0 auto",
          padding: "clamp(4.5rem, 6vw, 5.5rem) clamp(1rem, 4vw, 2rem) 2.5rem",
        }}
      >
        {/* Hero / intro */}
        <section style={{ marginBottom: "2.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
            <Image
              src={staticProfile.avatarUrl}
              alt="Portrait of Yussif Sare, full-stack and systems developer"
              width={72}
              height={72}
              priority
              style={{
                width: 72,
                height: 72,
                objectFit: "cover",
                borderRadius: "50%",
                border: "2px solid var(--line)",
                filter: "grayscale(1) contrast(1.08)",
              }}
            />
            <h1
              style={{
                margin: 0,
                fontFamily: "var(--font-archivo-black)",
                fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                lineHeight: 1,
                letterSpacing: "-0.03em",
                color: "var(--paper)",
              }}
            >
              Yussif Sare
            </h1>
          </div>
          <p
            style={{
              margin: "0.75rem 0 0",
              maxWidth: "58ch",
              fontFamily: "var(--font-dm-mono)",
              fontSize: "0.85rem",
              lineHeight: 1.5,
              color: FAINT,
            }}
          >
            {staticProfile.bio}
          </p>
        </section>

        {/* Education */}
        <section id="education" style={{ marginBottom: "2.25rem" }}>
          <div style={{ display: "grid", gap: "0.4rem", marginBottom: "1.1rem" }}>
            <span style={kickerStyle}>02 / Education</span>
            <h2 style={h2Style}>
              Schooled <span style={{ color: "var(--red)" }}>Here</span>
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "clamp(5.5rem, 14vw, 9rem) minmax(0, 1fr)",
              columnGap: "1.25rem",
              alignItems: "start",
            }}
          >
            <p
              style={{
                margin: 0,
                fontFamily: "var(--font-dm-mono)",
                fontSize: "0.66rem",
                lineHeight: 1.45,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: MUTED,
              }}
            >
              <span style={{ color: "var(--red)" }}>2025 — 2028</span>
              <span> · Expected</span>
            </p>
            <div style={{ display: "grid", gap: "0.35rem" }}>
              <h3 style={h3Style}>HND Computer Science</h3>
              <p style={noteStyle}>Accra Technical University, Accra — Ghana · Level 300.</p>
            </div>
          </div>
        </section>

        {/* Selected Work */}
        <section id="selected-work" style={{ marginBottom: "2.25rem" }}>
          <header style={{ display: "grid", gap: "0.4rem", marginBottom: "1.1rem" }}>
            <span style={kickerStyle}>Selected Work — {selectedWorkRepos.length} repos</span>
            <h2 style={h2Style}>
              Selected <span style={{ color: "var(--red)" }}>Work</span>
            </h2>
          </header>

          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {selectedWorkRepos.map((repo) => (
              <li
                key={repo.id}
                style={{
                  marginBottom: "0.25rem",
                  borderBottom: "1px solid var(--line)",
                }}
              >
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "2.25rem minmax(0, 1fr) 1.5rem",
                    gap: "0.85rem",
                    alignItems: "start",
                    padding: "0.85rem 0 0.85rem 0.5rem",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-dm-mono)",
                      fontSize: "0.75rem",
                      letterSpacing: "0.1em",
                      color: MUTED,
                    }}
                  >
                    {String(repo.rank ?? repo.id).padStart(2, "0")}
                  </span>

                  <span style={{ display: "grid", gap: "0.35rem" }}>
                    <span style={{ ...kickerStyle, fontSize: "0.62rem" }}>
                      {repo.genre || "Project"}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-archivo-black)",
                        fontSize: "clamp(1.05rem, 2vw, 1.3rem)",
                        lineHeight: 1.02,
                        letterSpacing: "-0.02em",
                        textTransform: "uppercase",
                        color: "var(--paper)",
                      }}
                    >
                      {repo.name}
                    </span>
                    <span style={noteStyle}>{repo.description}</span>
                    <span
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        gap: "0.65rem",
                        fontFamily: "var(--font-dm-mono)",
                        fontSize: "0.64rem",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: MUTED,
                      }}
                    >
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
                        <span
                          style={{
                            width: "7px",
                            height: "7px",
                            background:
                              repo.language === "TypeScript" || repo.language === "Python"
                                ? "var(--cobalt)"
                                : repo.language === "Java"
                                ? "var(--red)"
                                : repo.language === "C" || repo.language === "C++"
                                ? "var(--acid)"
                                : repo.language === "PHP"
                                ? "var(--paper)"
                                : "var(--line)",
                          }}
                        />
                        {repo.language || "Unknown"}
                      </span>
                      <span aria-hidden="true">|</span>
                      <span style={{ color: repo.stars > 0 ? "var(--acid)" : MUTED }}>
                        ★ {repo.stars}
                      </span>
                    </span>
                  </span>

                  <span style={{ justifySelf: "end", fontSize: "1.1rem", lineHeight: 1, color: "var(--paper)" }}>
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Experience Timeline */}
        <section id="experience" style={{ marginBottom: "2.25rem" }}>
          <header style={{ display: "grid", gap: "0.4rem", marginBottom: "1.1rem" }}>
            <span style={kickerStyle}>03 / Experience — {EXPERIENCE_ITEMS.length} entries</span>
            <h2 style={h2Style}>
              The <span style={{ color: "var(--red)" }}>Long</span> Way Round
            </h2>
          </header>

          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "1.35rem" }}>
            {EXPERIENCE_ITEMS.map((item) => (
              <li
                key={item.id}
                style={{
                  position: "relative",
                  display: "grid",
                  gridTemplateColumns: "clamp(5.5rem, 14vw, 9rem) minmax(0, 1fr)",
                  columnGap: "1.25rem",
                  alignItems: "start",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: "clamp(5.5rem, 14vw, 9rem)",
                    top: "0.28rem",
                    width: "8px",
                    height: "8px",
                    marginLeft: "-4px",
                    background: "var(--night)",
                    border: "1px solid var(--red)",
                  }}
                />
                <p
                  style={{
                    margin: 0,
                    fontFamily: "var(--font-dm-mono)",
                    fontSize: "0.66rem",
                    lineHeight: 1.45,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: MUTED,
                  }}
                >
                  <span style={{ color: "var(--red)" }}>{item.period}</span>
                  <span>{item.sub}</span>
                </p>
                <div style={{ display: "grid", gap: "0.4rem" }}>
                  <h3 style={h3Style}>{item.title}</h3>
                  <p style={noteStyle}>{item.note}</p>
                  <span style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    {item.tags.map((tag) => (
                      <span key={tag} style={tagStyle}>
                        {tag}
                      </span>
                    ))}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Skills Groups */}
        <SkillsGroup title="Languages" items={["TypeScript", "JavaScript", "Python", "C / C++"]} />
        <SkillsGroup
          title="Frameworks & Edge"
          items={["React", "Next.js", "Cloudflare Workers / D1", "GSAP"]}
        />
        <SkillsGroup
          title="Tools & Systems"
          items={["Git", "Linux / Bash / Neovim", "CMake / ONNX / WASM", "GitHub"]}
        />
        <SkillsGroup title="Data & AI" items={["Bounding Box", "Segmentation", "3D Point Cloud"]} />
        <SkillsGroup
          title="Certifications"
          items={["Certified Data Labeling Specialist — Datamaker (2023)"]}
        />

        <footer
          className="pro-no-print"
          style={{
            marginTop: "2rem",
            padding: "1.25rem 0",
            borderTop: "1px solid var(--line)",
            textAlign: "center",
          }}
        >
          <p
            style={{
              margin: 0,
              fontFamily: "var(--font-dm-mono)",
              fontSize: "0.68rem",
              lineHeight: 1.6,
              color: FAINT,
            }}
          >
            Built with {staticProfile.username}.{" "}
            <Link href="/" style={{ color: "var(--red)", textDecoration: "underline" }}>
              Back home
            </Link>
          </p>
        </footer>
      </main>
    </>
  );
}
