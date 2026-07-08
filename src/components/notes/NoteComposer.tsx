"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/lib/auth";
import { createClient } from "@/lib/supabase/client";
import { TrafficLights } from "@/components/os/TrafficLights";

interface NoteComposerProps {
  worldSlug: string;
  accent: string;
  onPublished?: () => void;
}

export function NoteComposer({ worldSlug, accent, onPublished }: NoteComposerProps) {
  const user = useAuth((s) => s.user);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [saving, setSaving] = useState(false);

  if (!user) return null;

  const handlePublish = async () => {
    if (!title.trim() || !body.trim()) return;
    setSaving(true);
    const supabase = createClient();
    await supabase.from("notes").insert({
      author_id: user.id,
      world_slug: worldSlug,
      title: title.trim(),
      body: body.trim(),
      published: true,
    });
    setSaving(false);
    setTitle("");
    setBody("");
    setOpen(false);
    onPublished?.();
  };

  const handleSaveDraft = async () => {
    if (!title.trim() && !body.trim()) return;
    setSaving(true);
    const supabase = createClient();
    await supabase.from("notes").insert({
      author_id: user.id,
      world_slug: worldSlug,
      title: title.trim(),
      body: body.trim(),
      published: false,
    });
    setSaving(false);
    setTitle("");
    setBody("");
    setOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="pressable btn-ghost !py-2 !px-4 text-[13px]"
        style={{ color: accent }}
      >
        + Write a note
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[900] bg-black/55 flex items-center justify-center p-4"
            style={{ backdropFilter: "blur(10px)" }}
            onClick={() => setOpen(false)}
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
                <TrafficLights onClose={() => setOpen(false)} onMinimize={() => setOpen(false)} />
                <span className="flex-1 text-center text-[11px] tracking-[0.14em] uppercase text-ink-faint font-medium pr-[52px]">
                  New note
                </span>
              </div>

              <div className="p-5">
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Title"
                  className="w-full bg-transparent border-none text-[18px] font-serif placeholder:text-ink-faint focus:outline-none mb-3"
                  autoFocus
                />
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Write about this world..."
                  rows={10}
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3.5 py-3 text-[14px] font-light leading-relaxed placeholder:text-ink-faint focus:outline-none focus:border-white/[0.15] transition-colors resize-none"
                />
                <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/[0.07]">
                  <button
                    onClick={handleSaveDraft}
                    disabled={saving}
                    className="pressable text-[12px] text-ink-faint hover:text-ink-dim transition-colors"
                  >
                    Save draft
                  </button>
                  <button
                    onClick={handlePublish}
                    disabled={saving || !title.trim() || !body.trim()}
                    className="pressable btn-primary !py-2 !px-5 text-[13px] disabled:opacity-40"
                    style={{ background: accent }}
                  >
                    {saving ? "Publishing..." : "Publish"}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
