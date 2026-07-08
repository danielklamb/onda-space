"use client";

import { useEffect, useState } from "react";
import { playWorldAmbience } from "@/lib/ambience";
import { useSettings } from "@/lib/settings";
import { usePlayer } from "@/lib/player";
import { tracksForWorld } from "@/lib/tracks";

/**
 * World hero controls: one-tap "Play this world" (starts the soundtrack +
 * arms the lore auto-cue so the music follows the reading), atmosphere
 * replay, and the atmos-sound toggle.
 */
export function AtmosphereControls({ slug }: { slug: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const atmosphereSound = useSettings((s) => s.atmosphereSound);
  const toggle = useSettings((s) => s.toggleAtmosphereSound);
  const playTrack = usePlayer((s) => s.playTrack);
  const setAutoCue = usePlayer((s) => s.setAutoCue);
  const current = usePlayer((s) => s.track);
  const isPlaying = usePlayer((s) => s.isPlaying);

  const tracks = tracksForWorld(slug);
  const playable = tracks.filter((t) => t.previewUrl);
  const worldPlaying =
    isPlaying && playable.some((t) => t.id === current?.id);

  const playWorld = () => {
    if (!playable.length) return;
    setAutoCue(true); // arm the lore soundtrack — reading takes over from here
    playTrack(playable[0], tracks);
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5 mt-6">
      <button className="pressable btn-primary !py-2.5" onClick={playWorld}>
        <span aria-hidden>{worldPlaying ? "♪" : "▶"}</span>
        {worldPlaying ? "World playing — read on" : "Play this world"}
      </button>
      <button
        className="pressable btn-ghost !py-2 !px-4 text-[13px]"
        onClick={() => playWorldAmbience(slug)}
      >
        ⟡ Atmosphere
      </button>
      {mounted && (
        <button
          className={`chip pressable ${atmosphereSound ? "" : "opacity-50"}`}
          onClick={toggle}
          aria-pressed={atmosphereSound}
          title="World entry sound"
        >
          {atmosphereSound ? "🔊" : "🔇"} atmos sound
        </button>
      )}
    </div>
  );
}
