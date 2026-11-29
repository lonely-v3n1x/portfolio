import { CAPABILITIES } from "@/data/portfolio";

export default function Arsenal() {
  return (
    <section id="arsenal" aria-labelledby="arsenal-heading" className="section section-defer">
      <span aria-hidden="true" data-ghost className="ghost-num ghost-num--stroke">
        02
      </span>

      <header className="section__head">
        <div>
          <p className="kicker kicker--red">03 / Capability Matrix</p>
          <h2 id="arsenal-heading" data-wipe className="display-h2">
            Arsenal
          </h2>
        </div>
        <p className="section__head-copy">
          Production tools proven across live repositories — zero arbitrary percentage bars.
        </p>
      </header>

      <div className="arsenal-grid">
        {CAPABILITIES.map((pillar) => (
          <article key={pillar.code} data-reveal className="arsenal-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="kicker" style={{ color: "var(--acid)" }}>
                {pillar.code}
              </span>
              <span className="kicker">{pillar.items.length} tools</span>
            </div>
            <h3 className="arsenal-card__title">{pillar.title}</h3>
            <p style={{ margin: 0, fontSize: "0.9rem", lineHeight: 1.55, color: "var(--muted)" }}>
              {pillar.summary}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
              {pillar.items.map((item) => (
                <span key={item} className="tag-chip">
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
