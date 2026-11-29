"use client";

import { useState } from "react";
import type { GitHubProfile, Repo } from "@/data/github";
import Boot from "@/components/Boot";
import { SmoothScroll } from "@/components/SmoothScroll";
import CursorBubble from "@/components/CursorBubble";
import TrailLayer from "@/components/TrailLayer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import SelectedWork from "@/components/SelectedWork";
import Arsenal from "@/components/Arsenal";
import Experience from "@/components/Experience";
import { Contact } from "@/components/Contact";
import CommandPalette from "@/components/CommandPalette";

export default function HomeClient({
  initialProfile,
  initialRepos,
}: {
  initialProfile: GitHubProfile;
  initialRepos: Repo[];
}) {
  const [bootDone, setBootDone] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <>
      <SmoothScroll>
        <CursorBubble />
        <TrailLayer />
        <Header onOpenPalette={() => setPaletteOpen(true)} />
        <main>
          <Hero ready={bootDone} />
          <About initialProfile={initialProfile} />
          <SelectedWork initialRepos={initialRepos} />
          <Arsenal />
          <Experience />
          <Contact initialProfile={initialProfile} />
        </main>
      </SmoothScroll>
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
      {!bootDone ? <Boot onDone={() => setBootDone(true)} /> : null}
    </>
  );
}
