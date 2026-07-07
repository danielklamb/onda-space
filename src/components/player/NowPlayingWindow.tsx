"use client";

import { useState } from "react";
import { motion } from "framer-motion";

/**
 * Phase 0: UI shell only — no audio yet.
 * Phase 1 wires this to <audio> + preview_url queue (Agenda Radio pattern).
 */
export function NowPlayingContent() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="p-4">
      <div className="flex items-center gap-3.5">
        {/* Album art placeholder — spectrum gradient */}
        <div
          className="size-14 rounded-lg shrink-0 hairline"
          style={{
            background:
              "linear-gradient(135deg, var(--sp-violet), var(--sp-rose) 55%, var(--sp-amber))",
          }}
        />
        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-medium truncate">Digital Love</p>
          <p className="text-[12px] text-ink-dim truncate">Daft Punk · Discovery</p>
        </div>
        <motion.button
          aria-label={playing ? "Pause" : "Play preview"}
          whileTap={{ scale: 0.9 }}
          onClick={() => setPlaying((p) => !p)}
          className="pressable size-10 rounded-full bg-ink text-canvas flex items-center justify-center shrink-0"
        >
          {playing ? (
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

      {/* Progress */}
      <div className="mt-3.5">
        <div className="h-1 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{
              width: "34%",
              background: "linear-gradient(90deg, var(--sp-violet), var(--sp-rose))",
            }}
            animate={playing ? { opacity: [1, 0.7, 1] } : { opacity: 1 }}
            transition={{ repeat: playing ? Infinity : 0, duration: 2 }}
          />
        </div>
        <div className="flex justify-between mt-1.5 text-[10px] text-ink-faint tabular-nums">
          <span>0:10</span>
          <span>0:30 preview</span>
        </div>
      </div>

      <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.07]">
        <span className="chip pressable">♥ 128 resonates</span>
        <a className="text-[11px] text-ink-dim hover:text-ink transition-colors" href="#">
          Open on Spotify ↗
        </a>
      </div>
    </div>
  );
}
