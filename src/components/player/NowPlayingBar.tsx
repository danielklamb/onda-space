"use client";

/* eslint-disable @next/next/no-img-element */
import { motion, AnimatePresence } from "framer-motion";
import { usePlayer } from "@/lib/player";

const fmt = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/**
 * The docked now-playing bar. Slim, bottom of the screen, out of the way
 * of reading. Replaces the floating player window.
 */
export function NowPlayingBar() {
  const { track, isPlaying, currentTime, duration, autoCue, showBar, playbackError } =
    usePlayer();
  const { togglePlay, setAutoCue, setShowBar, next } = usePlayer();

  const pct = duration ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <AnimatePresence>
      {track && showBar && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ type: "spring", stiffness: 360, damping: 32 }}
          className="fixed bottom-0 inset-x-0 z-[450]"
        >
          <div className="glass-heavy border-x-0 border-b-0 relative">
            {/* progress hairline across the top edge */}
            <div className="absolute top-0 inset-x-0 h-[2px] bg-white/[0.06]">
              <div
                className="h-full transition-[width] duration-300 ease-linear"
                style={{
                  width: `${pct}%`,
                  background:
                    "linear-gradient(90deg, var(--sp-violet), var(--sp-rose))",
                }}
              />
            </div>

            <div className="max-w-5xl mx-auto px-4 h-16 flex items-center gap-3.5">
              {track.artworkUrl ? (
                <img
                  src={track.artworkUrl}
                  alt=""
                  className="size-10 rounded-md hairline object-cover shrink-0"
                  draggable={false}
                />
              ) : (
                <div
                  className="size-10 rounded-md hairline shrink-0"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--sp-violet), var(--sp-rose))",
                  }}
                />
              )}

              <div className="min-w-0 flex-1 sm:flex-none sm:w-56">
                <p className="text-[13.5px] font-medium truncate leading-tight">
                  {track.title}
                </p>
                <p
                  className="text-[11.5px] truncate leading-tight"
                  style={playbackError ? { color: "var(--sp-rose)" } : undefined}
                >
                  {playbackError ?? `${track.artist} · ${track.album}`}
                </p>
              </div>

              <motion.button
                aria-label={isPlaying ? "Pause" : "Play preview"}
                whileTap={{ scale: 0.9 }}
                onClick={togglePlay}
                className="pressable size-9 rounded-full bg-ink text-canvas flex items-center justify-center shrink-0"
              >
                {isPlaying ? (
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor">
                    <rect x="1.5" y="1" width="3.2" height="10" rx="1" />
                    <rect x="7.3" y="1" width="3.2" height="10" rx="1" />
                  </svg>
                ) : (
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor">
                    <path d="M2.5 1.2 L10.8 6 L2.5 10.8 Z" />
                  </svg>
                )}
              </motion.button>

              <button
                aria-label="Next track"
                onClick={next}
                className="pressable size-8 rounded-full hairline bg-white/[0.04] text-ink-dim hover:text-ink flex items-center justify-center shrink-0"
              >
                <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor">
                  <path d="M1.5 1.2 L8 6 L1.5 10.8 Z" />
                  <rect x="9" y="1.2" width="1.8" height="9.6" rx="0.9" />
                </svg>
              </button>

              <span className="hidden sm:block text-[10.5px] text-ink-faint tabular-nums shrink-0">
                {fmt(currentTime)} / {fmt(duration || 30)}
              </span>

              <div className="flex-1 hidden sm:block" />

              <button
                className={`chip pressable hidden md:inline-flex ${autoCue ? "" : "opacity-50"}`}
                onClick={() => setAutoCue(!autoCue)}
                aria-pressed={autoCue}
                title="Let essays cue tracks as you read"
              >
                {autoCue ? "◉" : "○"} lore soundtrack
              </button>

              {track.itunesUrl && (
                <a
                  className="hidden md:block text-[11px] text-ink-dim hover:text-ink transition-colors shrink-0"
                  href={track.itunesUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Full track ↗
                </a>
              )}

              <button
                aria-label="Hide player"
                onClick={() => setShowBar(false)}
                className="pressable size-7 rounded-full text-ink-faint hover:text-ink flex items-center justify-center shrink-0"
              >
                <svg width="10" height="10" viewBox="0 0 10 10" stroke="currentColor" strokeWidth="1.4" fill="none">
                  <path d="M1.5 1.5 L8.5 8.5 M8.5 1.5 L1.5 8.5" />
                </svg>
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
