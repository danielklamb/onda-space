"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useEntry } from "@/lib/entry";
import { tracksForWorld } from "@/lib/tracks";

/**
 * Full-screen "entering the atmosphere" transition — personalized per world:
 * the world's motif rises behind its name and its real album artwork
 * fans in beneath.
 */

/* ─── per-world splash motifs ───────────────────────────────── */

function DaftPunkMotif() {
  return (
    <motion.svg
      initial={{ opacity: 0, y: 40, scale: 0.85 }}
      animate={{ opacity: 0.9, y: 0, scale: 1 }}
      transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      width="300" height="200" viewBox="0 0 340 240" fill="none"
      className="absolute"
      style={{ filter: "drop-shadow(0 0 34px rgba(127,119,221,0.6))" }}
    >
      <path d="M170 20 L320 220 L20 220 Z" stroke="#a49df0" strokeWidth="2.5" />
      <path d="M170 20 L170 220" stroke="#6fb3f0" strokeWidth="1.25" opacity="0.7" />
      <path d="M170 20 L245 220 M170 20 L95 220" stroke="#a49df0" strokeWidth="1" opacity="0.55" />
    </motion.svg>
  );
}

function GratefulDeadMotif() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.4, rotate: -90 }}
      animate={{ opacity: 0.85, scale: 1, rotate: 0 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="absolute size-[54vmin] rounded-full"
      style={{
        background:
          "conic-gradient(from 0deg, rgba(239,159,39,0.5), rgba(212,83,126,0.45), rgba(127,119,221,0.45), rgba(93,202,165,0.45), rgba(239,159,39,0.5))",
        filter: "blur(30px)",
        animation: "gd-spin 22s linear infinite",
      }}
    />
  );
}

function JungleMotif() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.6 }}
        animate={{ opacity: 0.95, y: 0, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="absolute size-[34vmin] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(239,159,39,0.75), rgba(216,90,48,0.4) 55%, transparent 72%)",
          filter: "blur(8px)",
        }}
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-[22%] flex items-end gap-2.5"
      >
        {Array.from({ length: 9 }).map((_, i) => (
          <motion.span
            key={i}
            animate={{ scaleY: [0.8, 1.15, 0.8] }}
            transition={{ duration: 1.1, delay: i * 0.09, repeat: Infinity }}
            className="block w-2 rounded-full origin-bottom"
            style={{
              height: 26 + ((i * 11) % 22),
              background: "linear-gradient(to top, rgba(93,202,165,0.85), rgba(55,138,221,0.5))",
            }}
          />
        ))}
      </motion.div>
    </>
  );
}

function YeatMotif() {
  return (
    <>
      <motion.svg
        initial={{ opacity: 0, y: -50, rotate: -18 }}
        animate={{ opacity: 0.95, y: 0, rotate: [0, 9, -7, 4, 0] }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        width="130" height="145" viewBox="0 0 72 80" fill="none"
        className="absolute"
        style={{ filter: "drop-shadow(0 0 26px rgba(212,83,126,0.7))", transformOrigin: "50% 10%" }}
      >
        <path
          d="M36 8 C22 8 16 20 16 34 C16 48 10 54 8 58 L64 58 C62 54 56 48 56 34 C56 20 50 8 36 8 Z"
          stroke="#e87ba1" strokeWidth="2.25"
        />
        <circle cx="36" cy="66" r="5" stroke="#a49df0" strokeWidth="2" />
      </motion.svg>
      {["-34vmin", "34vmin"].map((x, i) => (
        <motion.span
          key={x}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: [0, 0.85, 0.6], y: -30 }}
          transition={{ duration: 1.6, delay: 0.3 + i * 0.25 }}
          className="absolute font-serif italic text-[42px]"
          style={{ color: "rgba(212,83,126,0.8)", translate: `${x} 0` }}
        >
          ë
        </motion.span>
      ))}
    </>
  );
}

const MOTIFS: Record<string, () => React.ReactNode> = {
  "daft-punk": DaftPunkMotif,
  "grateful-dead": GratefulDeadMotif,
  jungle: JungleMotif,
  yeat: YeatMotif,
};

/* ─── the portal ────────────────────────────────────────────── */

export function EntryPortal() {
  const entering = useEntry((s) => s.entering);
  const finishEntry = useEntry((s) => s.finishEntry);

  useEffect(() => {
    if (!entering) return;
    const t = setTimeout(finishEntry, 1900);
    return () => clearTimeout(t);
  }, [entering, finishEntry]);

  const Motif = entering ? MOTIFS[entering.slug] : null;
  const artworks = entering
    ? tracksForWorld(entering.slug)
        .map((t) => t.artworkUrl)
        .filter((u): u is string => Boolean(u))
        .filter((u, i, arr) => arr.indexOf(u) === i)
        .slice(0, 4)
    : [];

  return (
    <AnimatePresence>
      {entering && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: "easeOut" } }}
          className="fixed inset-0 z-[950] flex items-center justify-center overflow-hidden"
          style={{ background: "rgba(6,6,8,0.94)", backdropFilter: "blur(20px)" }}
        >
          {/* racing rings */}
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.1, opacity: 0 }}
              animate={{ scale: 3.4, opacity: [0, 0.5, 0] }}
              transition={{ duration: 1.6, delay: i * 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="absolute rounded-full"
              style={{
                width: "60vmin",
                height: "60vmin",
                border: `1.5px solid ${i % 2 ? entering.accentB : entering.accent}`,
                boxShadow: `0 0 60px ${i % 2 ? entering.accentB : entering.accent}44 inset`,
              }}
            />
          ))}

          {/* core glow in world colors */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.15, 1], opacity: [0, 0.8, 0.5] }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            className="absolute rounded-full blur-3xl"
            style={{
              width: "46vmin",
              height: "46vmin",
              background: `radial-gradient(circle, ${entering.accent}66, ${entering.accentB}22 60%, transparent 75%)`,
            }}
          />

          {/* the world's own motif */}
          {Motif && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <Motif />
            </div>
          )}

          {/* name + world title */}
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
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 0.75, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="font-serif italic text-[15px] text-ink-dim mt-3"
            >
              {entering.title}
            </motion.p>

            {/* real album artwork fanning in */}
            {artworks.length > 0 && (
              <div className="flex justify-center gap-3 mt-8">
                {artworks.map((url, i) => (
                  <motion.img
                    key={url}
                    src={url}
                    alt=""
                    draggable={false}
                    initial={{ opacity: 0, y: 26, rotate: i % 2 ? 6 : -6, scale: 0.7 }}
                    animate={{ opacity: 1, y: 0, rotate: (i - (artworks.length - 1) / 2) * 4, scale: 1 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.55 + i * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="size-16 rounded-lg object-cover hairline"
                    style={{ boxShadow: `0 10px 30px rgba(0,0,0,0.6), 0 0 20px ${entering.accent}22` }}
                  />
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
