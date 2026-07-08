"use client";

import { useRouter } from "next/navigation";
import { useEntry } from "@/lib/entry";
import { playWorldAmbience } from "@/lib/ambience";
import type { World } from "@/lib/worlds";

/** A world portal: click → ambience + entry transition → the world. */
export function WorldPortalCard({ world }: { world: World }) {
  const router = useRouter();
  const startEntry = useEntry((s) => s.startEntry);

  const enter = () => {
    playWorldAmbience(world.slug); // user gesture: AudioContext unlocks here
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
    <a
      href={`/worlds/${world.slug}`}
      onClick={(e) => {
        e.preventDefault();
        enter();
      }}
      className="pressable glass rounded-2xl p-6 group relative overflow-hidden block"
    >
      <div
        className="absolute inset-0 opacity-[0.14] group-hover:opacity-25 transition-opacity duration-500"
        style={{
          background: `radial-gradient(120% 100% at 20% 0%, ${world.accent}, transparent 60%), radial-gradient(120% 100% at 90% 100%, ${world.accentB}, transparent 60%)`,
        }}
      />
      <div className="relative">
        <p className="text-[10px] tracking-[0.18em] uppercase text-ink-faint mb-3">
          {world.scene}
        </p>
        <h2 className="font-serif text-[24px] leading-tight mb-1.5">{world.artist}</h2>
        <p className="font-serif italic text-[15px] text-ink-dim leading-snug mb-4">
          {world.title}
        </p>
        <p className="text-[13px] text-ink-dim font-light leading-relaxed line-clamp-2">
          {world.tagline}
        </p>
        <span className="inline-block mt-5 text-[12px] tracking-wide" style={{ color: world.accent }}>
          Enter world →
        </span>
      </div>
    </a>
  );
}
