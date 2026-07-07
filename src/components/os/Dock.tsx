"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWindows, type WindowKind } from "@/lib/windows";

const ICONS: Record<WindowKind, { label: string; glyph: string; hue: string }> = {
  player: { label: "Now Playing", glyph: "♪", hue: "var(--sp-violet)" },
  transmission: { label: "Transmission", glyph: "◉", hue: "var(--sp-amber)" },
};

export function Dock() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const windows = useWindows((s) => s.windows);
  const { openWindow, restoreWindow } = useWindows();
  if (!mounted) return null;

  const items = (Object.keys(ICONS) as WindowKind[]).map((id) => ({
    id,
    ...ICONS[id],
    minimized: windows[id].open && windows[id].minimized,
  }));

  return (
    <div className="fixed bottom-4 inset-x-0 z-[400] flex justify-center pointer-events-none">
      <div className="glass rounded-2xl px-3 py-2 flex items-end gap-2 pointer-events-auto">
        {items.map((item) => (
          <motion.button
            key={item.id}
            whileHover={{ scale: 1.22, y: -6 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
            onClick={() =>
              item.minimized ? restoreWindow(item.id) : openWindow(item.id)
            }
            aria-label={item.label}
            title={item.label}
            className="relative size-11 rounded-xl hairline flex items-center justify-center text-[17px] cursor-pointer"
            style={{
              background: `linear-gradient(160deg, color-mix(in srgb, ${item.hue} 32%, transparent), rgba(255,255,255,0.04))`,
            }}
          >
            {item.glyph}
            <AnimatePresence>
              {item.minimized && (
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
