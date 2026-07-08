"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { WORLDS } from "@/lib/worlds";
import { FREQUENCIES } from "@/lib/frequencies";
import { TRACKS, type Track } from "@/lib/tracks";
import { usePlayer } from "@/lib/player";

interface Item {
  id: string;
  kind: "world" | "frequency" | "journal" | "track";
  label: string;
  sub: string;
  hue: string;
  href?: string;
  track?: Track;
}

function buildIndex(): Item[] {
  const items: Item[] = [];
  for (const w of WORLDS)
    items.push({
      id: `world-${w.slug}`,
      kind: "world",
      label: w.artist,
      sub: `World · ${w.scene}`,
      hue: w.accent,
      href: `/worlds/${w.slug}`,
    });
  for (const f of FREQUENCIES)
    items.push({
      id: `freq-${f.slug}`,
      kind: "frequency",
      label: f.name,
      sub: "Frequency",
      hue: f.hue,
      href: `/frequencies/${f.slug}`,
    });
  items.push({
    id: "journal-manifesto",
    kind: "journal",
    label: "The Onda Thesis",
    sub: "Journal · Entry 001",
    hue: "#f2f0ec",
    href: "/journal/manifesto",
  });
  for (const [slug, list] of Object.entries(TRACKS)) {
    const world = WORLDS.find((w) => w.slug === slug);
    for (const t of list)
      items.push({
        id: `track-${t.id}`,
        kind: "track",
        label: t.title,
        sub: `${t.artist} · plays instantly`,
        hue: world?.accent ?? "#7f77dd",
        track: t,
      });
  }
  return items;
}

const KIND_GLYPH = { world: "◆", frequency: "◉", journal: "✦", track: "♪" } as const;

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const playTrack = usePlayer((s) => s.playTrack);

  const index = useMemo(buildIndex, []);
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index;
    return index.filter(
      (i) => i.label.toLowerCase().includes(q) || i.sub.toLowerCase().includes(q)
    );
  }, [index, query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setCursor(0);
  }, []);

  const run = useCallback(
    (item: Item) => {
      if (item.kind === "track" && item.track) {
        const world = Object.entries(TRACKS).find(([, l]) =>
          l.some((t) => t.id === item.track!.id)
        );
        playTrack(item.track, world ? world[1] : undefined);
      } else if (item.href) {
        router.push(item.href);
      }
      close();
    },
    [playTrack, router, close]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") {
        close();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 30);
  }, [open]);

  useEffect(() => {
    setCursor(0);
  }, [query]);

  // expose an opener for the menu bar
  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("onda:open-palette", handler);
    return () => window.removeEventListener("onda:open-palette", handler);
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[900] bg-black/40 flex items-start justify-center pt-[16vh] px-4"
          onClick={close}
        >
          <motion.div
            initial={{ scale: 0.96, y: -8 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.97, y: -6 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="glass-heavy rounded-2xl w-full max-w-lg overflow-hidden"
            style={{ boxShadow: "var(--shadow-window-focus)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 h-12 border-b border-white/[0.07]">
              <span className="text-ink-faint text-[13px]">⌘K</span>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setCursor((c) => Math.min(c + 1, results.length - 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setCursor((c) => Math.max(c - 1, 0));
                  } else if (e.key === "Enter" && results[cursor]) {
                    run(results[cursor]);
                  }
                }}
                placeholder="Search worlds, frequencies, tracks…"
                className="flex-1 bg-transparent outline-none text-[14px] placeholder:text-ink-faint"
              />
            </div>
            <div className="max-h-[46vh] overflow-y-auto py-1.5">
              {results.length === 0 && (
                <p className="text-[13px] text-ink-faint text-center py-6">
                  Nothing on this frequency.
                </p>
              )}
              {results.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => run(item)}
                  onMouseEnter={() => setCursor(i)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                    i === cursor ? "bg-white/[0.07]" : ""
                  }`}
                >
                  <span
                    className="size-6 rounded-md hairline flex items-center justify-center text-[10px] shrink-0"
                    style={{
                      background: `color-mix(in srgb, ${item.hue} 24%, transparent)`,
                    }}
                  >
                    {KIND_GLYPH[item.kind]}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13.5px] truncate">{item.label}</span>
                    <span className="block text-[11px] text-ink-faint truncate">
                      {item.sub}
                    </span>
                  </span>
                  {i === cursor && (
                    <span className="text-[10px] text-ink-faint shrink-0">↵</span>
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
