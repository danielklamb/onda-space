"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { WORLDS } from "@/lib/worlds";
import { useEntry } from "@/lib/entry";
import { playWorldAmbience } from "@/lib/ambience";
import type { World } from "@/lib/worlds";

function BlinkCursor() {
  const [on, setOn] = useState(true);
  useEffect(() => {
    const t = setInterval(() => setOn((v) => !v), 530);
    return () => clearInterval(t);
  }, []);
  return (
    <span
      className="inline-block w-[9px] h-[18px] ml-1 rounded-sm align-middle"
      style={{ background: "var(--sp-mint)", opacity: on ? 1 : 0, transition: "opacity 0.05s" }}
    />
  );
}

function PortalGate({ world, index }: { world: World; index: number }) {
  const router = useRouter();
  const startEntry = useEntry((s) => s.startEntry);
  const [hovered, setHovered] = useState(false);

  const enter = () => {
    playWorldAmbience(world.slug);
    startEntry({
      slug: world.slug,
      artist: world.artist,
      title: world.title,
      accent: world.accent,
      accentB: world.accentB,
    });
    setTimeout(() => router.push(`/worlds/${world.slug}`), 620);
  };

  return (
    <motion.button
      onClick={enter}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className="pressable relative overflow-hidden rounded-2xl text-left group"
      style={{
        background: "var(--glass-bg)",
        border: `1px solid ${hovered ? world.accent + "55" : "rgba(255,255,255,0.09)"}`,
        minHeight: "260px",
        boxShadow: hovered
          ? `0 0 60px ${world.accent}22, 0 4px 24px rgba(0,0,0,0.5), inset 0 0 0 1px ${world.accent}33`
          : "0 4px 24px rgba(0,0,0,0.35)",
        transition: "border-color 0.3s, box-shadow 0.3s",
      }}
    >
      {/* gradient fill */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(110% 90% at 20% 10%, ${world.accent}30, transparent 55%),
                       radial-gradient(90% 80% at 90% 90%, ${world.accentB}22, transparent 55%)`,
          opacity: hovered ? 1 : 0.6,
        }}
      />

      {/* subtle grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(${world.accent}0d 1px, transparent 1px),
                            linear-gradient(90deg, ${world.accent}0d 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
          opacity: hovered ? 0.6 : 0.2,
          transition: "opacity 0.4s",
        }}
      />

      {/* glow orb on hover */}
      <div
        className="absolute pointer-events-none transition-opacity duration-500 rounded-full blur-3xl"
        style={{
          width: "200px",
          height: "200px",
          top: "-40px",
          right: "-40px",
          background: world.accent,
          opacity: hovered ? 0.18 : 0,
        }}
      />

      <div className="relative p-6 flex flex-col h-full" style={{ minHeight: "260px" }}>
        {/* Terminal node label */}
        <div className="flex items-center justify-between mb-auto">
          <span
            className="font-mono text-[9.5px] tracking-[0.22em] uppercase"
            style={{ color: world.accent }}
          >
            NODE-0{index + 1} · {world.scene.split(" · ")[0]}
          </span>
          <span
            className="size-1.5 rounded-full animate-pulse"
            style={{ background: world.accent, boxShadow: `0 0 6px ${world.accent}` }}
          />
        </div>

        {/* Main label */}
        <div className="mt-8">
          <h2 className="font-serif text-[clamp(26px,3.5vw,36px)] leading-tight tracking-tight">
            {world.artist}
          </h2>
          <p className="font-serif italic text-[15px] text-ink-dim mt-1.5 leading-snug">
            {world.title}
          </p>
          <p className="text-[12.5px] text-ink-faint font-light mt-3 leading-relaxed line-clamp-2">
            {world.tagline}
          </p>
        </div>

        {/* Launch CTA */}
        <div className="mt-6 flex items-center gap-2">
          <span
            className="font-mono text-[11px] tracking-[0.18em] uppercase transition-colors duration-300"
            style={{ color: hovered ? world.accent : "var(--ink-faint)" }}
          >
            LAUNCH →
          </span>
        </div>
      </div>
    </motion.button>
  );
}

export default function WorldTerminal() {
  return (
    <div className="min-h-screen px-6">
      {/* Terminal header */}
      <header className="max-w-5xl mx-auto pt-10 pb-8">
        <p className="font-mono text-[10px] tracking-[0.28em] uppercase mb-3" style={{ color: "var(--sp-mint)" }}>
          onda_space / world_terminal
        </p>
        <div className="flex items-end gap-3">
          <h1 className="font-serif text-[clamp(30px,5vw,48px)] leading-[1.08] tracking-tight">
            Select your world
          </h1>
          <BlinkCursor />
        </div>
        <p className="text-ink-dim text-[14px] font-light mt-3 max-w-sm leading-relaxed">
          Four portals. Each one is a universe of lore, music, artifacts, and community.
        </p>

        {/* spectrum accent line */}
        <div className="mt-6 max-w-xs h-[2px] rounded-full overflow-hidden">
          <div
            className="h-full"
            style={{
              background: "linear-gradient(90deg, var(--sp-violet), var(--sp-mint), var(--sp-amber), var(--sp-rose))",
            }}
          />
        </div>
      </header>

      {/* Portal grid */}
      <section className="max-w-5xl mx-auto pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {WORLDS.map((w, i) => (
            <PortalGate key={w.slug} world={w} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
