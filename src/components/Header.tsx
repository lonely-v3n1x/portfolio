"use client";

import Link from "next/link";

interface HeaderProps {
  paused: boolean;
  onToggleMotion: () => void;
}

export default function Header({ paused, onToggleMotion }: HeaderProps) {
  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Primary">
        <a href="#top" data-magnetic data-scramble data-cursor-label="top" className="site-nav__brand">
          YS
        </a>
        <div className="site-nav__links">
          <a href="#quests" data-magnetic data-scramble data-cursor-label="work">
            Work
          </a>
          <a href="#arsenal" data-magnetic data-scramble data-cursor-label="stack" className="site-nav__hide-sm">
            Stack
          </a>
          <a href="#experience" data-magnetic data-scramble data-cursor-label="path" className="site-nav__hide-sm">
            Path
          </a>
          <a href="#contact" data-magnetic data-scramble data-cursor-label="signal">
            Contact
          </a>
          <button
            type="button"
            className="motion-toggle"
            onClick={onToggleMotion}
          >
            {paused ? "Play motion" : "Pause motion"}
          </button>
          <Link href="/pro" data-magnetic data-cursor-label="plain cv" className="site-nav__pro">
            /pro
          </Link>
        </div>
      </nav>
    </header>
  );
}
