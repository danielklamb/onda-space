"use client";

/* eslint-disable @next/next/no-img-element */
import { motion } from "framer-motion";
import { usePlayer } from "@/lib/player";

const fmt = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export function NowPlayingContent() {
  const { track, isPlaying, currentTime, duration, autoCue, playbackError } = usePlayer();
  const { togglePlay, setAutoCue } = usePlayer();

  if (!track) {
    return (
      <div className="p-5 text-center">
        <p className="text-[13px] text-ink-dim font-light">
          Nothing playing yet. Tap any track anywhere — it plays instantly.
        </p>
      </div>
    );
  }

  const pct = duration ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="p-4">
      <div className="flex items-center gap-3.5">
        {track.artworkUrl ? (
          <img
            src={track.artworkUrl}
            alt={`${track.album} artwork`}
            className="size-14 rounded-lg shrink-0 hairline object-cover"
            draggable={false}
          />
        ) : (
          <div
            className="size-14 rounded-lg shrink-0 hairline"
            style={{
              background:
                "linear-gradient(135deg, var(--sp-violet), var(--sp-rose) 55%, var(--sp-amber))",
            }}
          />
        )}
        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-medium truncate">{track.title}</p>
          <p
            className="text-[12px] truncate"
            style={playbackError ? { color: "var(--sp-rose)" } : undefined}
          >
            {playbackError ?? `${track.artist} · ${track.album}`}
          </p>
        </div>
        <motion.button
          aria-label={isPlaying ? "Pause" : "Play preview"}
          whileTap={{ scale: 0.9 }}
          onClick={togglePlay}
          className="pressable size-10 rounded-full bg-ink text-canvas flex items-center justify-center shrink-0"
        >
          {isPlaying ? (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
              <rect x="1.5" y="1" width="3.2" height="10" rx="1" />
              <rect x="7.3" y="1" width="3.2" height="10" rx="1" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
              <path d="M2.5 1.2 L10.8 6 L2.5 10.8 Z" />
            </svg>
          )}
        </motion.button>
      </div>

      <div className="mt-3.5">
        <div className="h-1 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full transition-[width] duration-300 ease-linear"
            style={{
              width: `${pct}%`,
              background: "linear-gradient(90deg, var(--sp-violet), var(--sp-rose))",
            }}
          />
        </div>
        <div className="flex justify-between mt-1.5 text-[10px] text-ink-faint tabular-nums">
          <span>{fmt(currentTime)}</span>
          <span>{fmt(duration || 30)} preview</span>
        </div>
      </div>

      <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.07]">
        <button
          className={`chip pressable ${autoCue ? "" : "opacity-50"}`}
          onClick={() => setAutoCue(!autoCue)}
          aria-pressed={autoCue}
          title="Let essays cue tracks as you read"
        >
          {autoCue ? "◉" : "○"} lore soundtrack
        </button>
        {track.itunesUrl && (
          <a
            className="text-[11px] text-ink-dim hover:text-ink transition-colors"
            href={track.itunesUrl}
            target="_blank"
            rel="noreferrer"
          >
            Open full track ↗
          </a>
        )}
      </div>
    </div>
  );
}
