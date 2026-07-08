"use client";

import { useEffect, useRef } from "react";
import { usePlayer } from "@/lib/player";
import { findTrackById } from "@/lib/tracks";

interface Props {
  cueTrackId?: string;
  children: React.ReactNode;
}

/**
 * Wraps an essay section. When it scrolls into view (and the reader has
 * armed the player + left the lore-soundtrack toggle on), the section's
 * track cues automatically.
 */
export function CueSection({ cueTrackId, children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const cueTrack = usePlayer((s) => s.cueTrack);

  useEffect(() => {
    if (!cueTrackId || !ref.current) return;
    const track = findTrackById(cueTrackId);
    if (!track) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) cueTrack(track);
        }
      },
      { rootMargin: "-25% 0px -55% 0px" }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [cueTrackId, cueTrack]);

  return <section ref={ref}>{children}</section>;
}
