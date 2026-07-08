"use client";

import { useWindows } from "@/lib/windows";
import { usePlayer } from "@/lib/player";
import { TRACKS } from "@/lib/tracks";

export function DeskActions() {
  const openWindow = useWindows((s) => s.openWindow);
  const playTrack = usePlayer((s) => s.playTrack);

  const playTheWave = () => {
    const all = Object.values(TRACKS).flat().filter((t) => t.previewUrl);
    if (all.length) playTrack(all[0], all);
  };

  return (
    <div className="flex flex-wrap gap-3 mt-8">
      <button className="pressable btn-primary" onClick={playTheWave}>
        <span aria-hidden>♪</span> Play the wave
      </button>
      <button className="pressable btn-ghost" onClick={() => openWindow("transmission")}>
        Today&apos;s transmission
      </button>
    </div>
  );
}
