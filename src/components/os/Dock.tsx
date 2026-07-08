"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWindows } from "@/lib/windows";
import { usePlayer } from "@/lib/player";

export function Dock() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const windows = useWindows((s) => s.windows);
  const { openWindow, restoreWindow } = useWindows();
  const track = usePlayer((s) => s.track);
  const showBar = usePlayer((s) => s.showBar);
  const setShowBar = usePlayer((s) => s.setShowBar);
  if (!mounted) return null;

  const tx = windows.transmission;
  const barVisible = Boolean(track && showBar);

  const items = [
    {
      id: "player",
      label: "Now Playing",
      glyph: "♪",
      hue: "var(--sp-violet)",
      dotted: Boolean(track && !showBar),
      onClick: () => setShowBar(true),
    },
    {
      id: "transmission",
      label: "Transmission",
      glyph: "◉",
      hue: "var(--sp-amber)",
      dotted: tx.open && tx.minimized,
      onClick: () =>
        tx.open && tx.minimized ? restoreWindow("transmission") : openWindow("transmission"),
    },
  ];

  return (
    <div
      className="fixed inset-x-0 z-[400] flex justify-center pointer-events-none transition-[bottom] duration-300"
      style={{ bottom: barVisible ? 84 : 16 }}
    >
      <div className="glass rounded-2xl px-3 py-2 flex items-end gap-2 pointer-events-auto">
        {items.map((item) => (
          <motion.button
            key={item.id}
            whileHover={{ scale: 1.22, y: -6 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
            onClick={item.onClick}
            aria-label={item.label}
            title={item.label}
            className="relative size-11 rounded-xl hairline flex items-center justify-center text-[17px] cursor-pointer"
            style={{
              background: `linear-gradient(160deg, color-mix(in srgb, ${item.hue} 32%, transparent), rgba(255,255,255,0.04))`,
            }}
          >
            {item.glyph}
            <AnimatePresence>
              {item.dotted && (
                <motion.span
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  className="absolute -bottom-[7px] size-1 rounded-full bg-ink/70"
                />
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
