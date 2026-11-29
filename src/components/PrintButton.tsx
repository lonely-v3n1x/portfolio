"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      style={{
        fontFamily: "var(--font-dm-mono)",
        fontSize: "0.66rem",
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        color: "var(--paper)",
        background: "transparent",
        border: "1px solid var(--line)",
        borderRadius: 999,
        padding: "0.38rem 0.85rem",
        cursor: "pointer",
      }}
    >
      Print / PDF
    </button>
  );
}
