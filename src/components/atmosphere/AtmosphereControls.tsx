"use client";

import { usePlayer } from "@/lib/player";
import { tracksForWorld } from "@/lib/tracks";

export function AtmosphereControls({ slug }: { slug: string }) {
  const playTrack = usePlayer((s) => s.playTrack);
  const setAutoCue = usePlayer((s) => s.setAutoCue);
  const current = usePlayer((s) => s.track);
  const isPlaying = usePlayer((s) => s.isPlaying);

  const tracks = tracksForWorld(slug);
  const playable = tracks.filter((t) => t.previewUrl);
  const worldPlaying = isPlaying && playable.some((t) => t.id === current?.id);

  const playWorld = () => {
    if (!playable.length) return;
    setAutoCue(true);
    playTrack(playable[0], tracks);
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5 mt-6">
      <button className="pressable btn-primary !py-2.5" onClick={playWorld}>
        <span aria-hidden>{worldPlaying ? "♪" : "▶"}</span>
        {worldPlaying ? "World playing — read on" : "Play this world"}
      </button>
    </div>
  );
}
