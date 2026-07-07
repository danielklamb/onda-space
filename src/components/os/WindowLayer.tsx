"use client";

import { useEffect, useState } from "react";
import { MicroWindow } from "./MicroWindow";
import { NowPlayingContent } from "@/components/player/NowPlayingWindow";

function TransmissionContent() {
  return (
    <div className="p-5">
      <p className="text-[10px] tracking-[0.2em] uppercase text-ink-faint mb-2.5">
        July 7 · Transmission 001
      </p>
      <p className="font-serif italic text-[17px] leading-relaxed">
        &ldquo;Nobody simply listens to Daft Punk. They enter the myth of two robots
        who chose to disappear so the music could become the face.&rdquo;
      </p>
      <p className="text-[12px] text-ink-dim mt-3 leading-relaxed">
        The Discovery world opens this week. Four tracks, one mythology, and the
        story of how French touch became a religion.
      </p>
    </div>
  );
}

export function WindowLayer() {
  // avoid SSR/localStorage hydration mismatch — render windows only after mount
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <>
      <MicroWindow id="player" width={340}>
        <NowPlayingContent />
      </MicroWindow>
      <MicroWindow id="transmission" width={360}>
        <TransmissionContent />
      </MicroWindow>
    </>
  );
}
