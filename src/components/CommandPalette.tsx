"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  run: () => void;
}

export default function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (next: boolean) => void;
}) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const items = useMemo<CommandItem[]>(() => {
    const goHash = (hash: string) => {
      onOpenChange(false);
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    };
    const openExternal = (url: string) => {
      onOpenChange(false);
      window.open(url, "_blank", "noopener,noreferrer");
    };
    return [
      { id: "work", label: "Work", hint: "#quests", run: () => goHash("#quests") },
      { id: "arsenal", label: "Arsenal", hint: "#arsenal", run: () => goHash("#arsenal") },
      { id: "experience", label: "Experience", hint: "#experience", run: () => goHash("#experience") },
      { id: "contact", label: "Contact", hint: "#contact", run: () => goHash("#contact") },
      {
        id: "pro",
        label: "View Pro CV",
        hint: "/pro",
        run: () => {
          onOpenChange(false);
          router.push("/pro");
        },
      },
      { id: "blink", label: "Open blinkgh.app", hint: "live", run: () => openExternal("https://blinkgh.app") },
      {
        id: "github",
        label: "Open GitHub (@lonely-v3n1x)",
        hint: "github",
        run: () => openExternal("https://github.com/lonely-v3n1x"),
      },
      {
        id: "email",
        label: copied ? "Copied ✓ (sareyussif63@gmail.com)" : "Copy Email (sareyussif63@gmail.com)",
        hint: "clipboard",
        run: () => {
          void navigator.clipboard?.writeText("sareyussif63@gmail.com").then(() => {
            setCopied(true);
            window.setTimeout(() => {
              setCopied(false);
              onOpenChange(false);
            }, 650);
          });
        },
      },
    ];
  }, [copied, onOpenChange, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) => item.label.toLowerCase().includes(q) || item.hint.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      const raf = window.requestAnimationFrame(() => {
        setQuery("");
        setActiveIndex(0);
        inputRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(raf);
    }
    if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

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
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const clampedIndex = Math.min(activeIndex, Math.max(0, filtered.length - 1));

  return (
    <dialog
      ref={dialogRef}
      className="cmd-palette"
      aria-labelledby="cmd-palette-title"
      {...({ closedby: "any" } as Record<string, string>)}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = "";
        onOpenChange(false);
      }}
    >
      <div className="cmd-palette__head">
        <span id="cmd-palette-title">&gt;_ command</span>
        <form method="dialog">
          <button type="submit" value="close" aria-label="Close command palette" className="cmd-palette__esc">
            ESC
          </button>
        </form>
      </div>

      <input
        ref={inputRef}
        type="search"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActiveIndex(0);
        }}
        onKeyDown={(e) => {
          if (filtered.length === 0) return;
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setActiveIndex((prev) => (prev + 1) % filtered.length);
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
          } else if (e.key === "Enter") {
            e.preventDefault();
            filtered[clampedIndex]?.run();
          }
        }}
        placeholder="Jump to section, open link, or copy email..."
        aria-label="Filter commands"
        className="cmd-palette__input"
        autoFocus
      />

      <ul className="cmd-palette__list" role="listbox" aria-label="Commands">
        {filtered.length === 0 ? (
          <li className="cmd-palette__empty">No matching command.</li>
        ) : (
          filtered.map((item, index) => (
            <li key={item.id}>
              <button
                type="button"
                role="option"
                aria-selected={index === clampedIndex}
                className={`cmd-palette__item${index === clampedIndex ? " is-active" : ""}`}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={item.run}
              >
                <span>{item.label}</span>
                <span className="cmd-palette__hint">{item.hint}</span>
              </button>
            </li>
          ))
        )}
      </ul>
    </dialog>
  );
}
