"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useEntry } from "@/lib/entry";

/**
 * Full-screen "entering the atmosphere" transition.
 * Concentric accent rings race outward while the world's name resolves,
 * then the veil lifts to reveal the world underneath.
 */
export function EntryPortal() {
  const entering = useEntry((s) => s.entering);
  const finishEntry = useEntry((s) => s.finishEntry);

  useEffect(() => {
    if (!entering) return;
    const t = setTimeout(finishEntry, 1650);
    return () => clearTimeout(t);
  }, [entering, finishEntry]);

  return (
    <AnimatePresence>
      {entering && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: "easeOut" } }}
          className="fixed inset-0 z-[950] flex items-center justify-center overflow-hidden"
          style={{ background: "rgba(6,6,8,0.92)", backdropFilter: "blur(20px)" }}
        >
          {/* racing rings */}
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.1, opacity: 0 }}
              animate={{ scale: 3.4, opacity: [0, 0.55, 0] }}
              transition={{
                duration: 1.5,
                delay: i * 0.18,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="absolute rounded-full"
              style={{
                width: "60vmin",
                height: "60vmin",
                border: `1.5px solid ${i % 2 ? entering.accentB : entering.accent}`,
                boxShadow: `0 0 60px ${i % 2 ? entering.accentB : entering.accent}44 inset`,
              }}
            />
          ))}

          {/* core glow */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.15, 1], opacity: [0, 0.8, 0.5] }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            className="absolute rounded-full blur-3xl"
            style={{
              width: "42vmin",
              height: "42vmin",
              background: `radial-gradient(circle, ${entering.accent}66, ${entering.accentB}22 60%, transparent 75%)`,
            }}
          />

          {/* name reveal */}
          <div className="relative text-center px-6">
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.6em" }}
              animate={{ opacity: 1, letterSpacing: "0.3em" }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="text-[10px] uppercase text-ink-faint mb-3"
            >
              Entering the world of
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 14, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif italic text-[clamp(34px,7vw,58px)] leading-none"
              style={{
                background: `linear-gradient(100deg, ${entering.accent}, #f2f0ec 50%, ${entering.accentB})`,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              {entering.artist}
            </motion.h2>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
