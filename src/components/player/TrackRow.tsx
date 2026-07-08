"use client";

/* eslint-disable @next/next/no-img-element */
import { usePlayer } from "@/lib/player";
import type { Track } from "@/lib/tracks";

interface Props {
  track: Track;
  queue: Track[];
  index: number;
  accent: string;
  accentB: string;
}

export function TrackRow({ track, queue, index, accent, accentB }: Props) {
  const playTrack = usePlayer((s) => s.playTrack);
  const current = usePlayer((s) => s.track);
  const isPlaying = usePlayer((s) => s.isPlaying);
  const active = current?.id === track.id;

  return (
    <button
      onClick={() => playTrack(track, queue)}
      className="pressable glass rounded-xl px-4 py-3 flex items-center gap-4 group w-full text-left"
      style={active ? { borderColor: `${accent}66` } : undefined}
      aria-label={`Play ${track.title}`}
    >
      <span className="text-[11px] text-ink-faint tabular-nums w-4">
        {active && isPlaying ? "♪" : index + 1}
      </span>
      {track.artworkUrl ? (
        <img
          src={track.artworkUrl}
          alt=""
          className="size-9 rounded-md shrink-0 hairline object-cover"
          draggable={false}
        />
      ) : (
        <div
          className="size-9 rounded-md shrink-0 hairline"
          style={{ background: `linear-gradient(135deg, ${accent}55, ${accentB}33)` }}
        />
      )}
      <div className="min-w-0 flex-1">
        <p className={`text-[14px] font-medium truncate ${active ? "" : ""}`}>
          {track.title}
        </p>
        <p className="text-[12px] text-ink-dim truncate">{track.album}</p>
      </div>
      <span
        className="size-8 rounded-full hairline flex items-center justify-center text-[10px] opacity-60 group-hover:opacity-100 transition-opacity shrink-0"
        style={{
          background: active
            ? `linear-gradient(135deg, ${accent}66, ${accentB}44)`
            : "rgba(255,255,255,0.04)",
        }}
      >
        {active && isPlaying ? "❚❚" : "▶"}
      </span>
    </button>
  );
}
