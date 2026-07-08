"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getArtifacts, KIND_META, type Artifact } from "@/lib/artifacts";
import { TrafficLights } from "@/components/os/TrafficLights";

/**
 * The Lore Board: the visual artifacts that define a world — keystones,
 * controversies, eras, scenes — as interactable cards. Click one and it
 * opens as a micro-window with the full story and source credit.
 */
export function LoreBoard({ slug, accent }: { slug: string; accent: string }) {
  const artifacts = getArtifacts(slug);
  const [open, setOpen] = useState<Artifact | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!artifacts.length) return null;

  return (
    <section className="max-w-3xl mx-auto py-8">
      <p className="text-[10px] tracking-[0.22em] uppercase text-ink-faint mb-4 pb-3 border-b border-white/[0.08]">
        The Lore Board · moments that made the world
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {artifacts.map((a, i) => {
          const meta = KIND_META[a.kind];
          const wide = a.kind === "keystone";
          return (
            <motion.button
              key={a.title}
              onClick={() => setOpen(a)}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              className={`pressable glass rounded-xl overflow-hidden text-left group ${
                wide ? "col-span-2" : ""
              }`}
              aria-label={`Open artifact: ${a.title}`}
            >
              <div className={`relative overflow-hidden ${wide ? "aspect-[21/9]" : "aspect-[4/3]"}`}>
                <img
                  src={a.image}
                  alt=""
                  loading={i < 2 ? "eager" : "lazy"}
                  draggable={false}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <span
                  className="absolute top-2 left-2 text-[9.5px] tracking-[0.12em] uppercase font-medium px-2 py-0.5 rounded-full backdrop-blur"
                  style={{
                    background: "rgba(0,0,0,0.5)",
                    color: meta.hue,
                    border: `1px solid color-mix(in srgb, ${meta.hue} 45%, transparent)`,
                  }}
                >
                  {meta.label}
                </span>
                <div className="absolute bottom-0 inset-x-0 p-3">
                  <p className="text-[13px] font-medium leading-snug drop-shadow">
                    {a.title}
                  </p>
                  <p className="text-[10.5px] text-ink-dim mt-0.5">{a.year}</p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* artifact detail — a micro-window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[900] bg-black/55 flex items-center justify-center p-4"
            style={{ backdropFilter: "blur(10px)" }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 14 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              className="glass-heavy rounded-[14px] overflow-hidden w-full max-w-lg max-h-[86vh] overflow-y-auto"
              style={{ boxShadow: "var(--shadow-window-focus)" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="window-titlebar flex items-center px-3.5 h-9 border-b border-white/[0.07] sticky top-0 glass-heavy z-10">
                <TrafficLights onClose={() => setOpen(null)} onMinimize={() => setOpen(null)} />
                <span className="flex-1 text-center text-[11px] tracking-[0.14em] uppercase text-ink-faint font-medium pr-[52px]">
                  {KIND_META[open.kind].label} · {open.year}
                </span>
              </div>

              <img
                src={open.image}
                alt=""
                className="w-full max-h-72 object-cover"
                draggable={false}
              />
              <div className="p-5">
                <h3 className="font-serif text-[22px] leading-tight mb-3">{open.title}</h3>
                <p className="text-[14px] font-light leading-relaxed text-ink-dim mb-4">
                  {open.story}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/[0.07]">
                  <p className="text-[10.5px] text-ink-faint italic">{open.credit}</p>
                  {open.source && (
                    <a
                      href={open.source.url}
                      target="_blank"
                      rel="noreferrer"
                      className="chip pressable"
                      style={{ color: accent }}
                    >
                      {open.source.label} ↗
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
