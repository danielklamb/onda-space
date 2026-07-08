"use client";

import { useEffect, useState, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { NoteComposer } from "./NoteComposer";
import { ResonanceButton } from "@/components/resonance/ResonanceButton";

interface Note {
  id: string;
  title: string;
  body: string;
  created_at: string;
  author: { display_name: string; avatar_url: string | null } | null;
}

export function WorldNotes({ slug, accent }: { slug: string; accent: string }) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNotes = useCallback(async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from("notes")
      .select("id, title, body, created_at, profiles!notes_author_id_fkey(display_name, avatar_url)")
      .eq("world_slug", slug)
      .eq("published", true)
      .order("created_at", { ascending: false })
      .limit(20);

    if (data) {
      setNotes(
        data.map((n: Record<string, unknown>) => ({
          id: n.id as string,
          title: n.title as string,
          body: n.body as string,
          created_at: n.created_at as string,
          author: n.profiles as Note["author"],
        }))
      );
    }
    setLoading(false);
  }, [slug]);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const timeAgo = (iso: string) => {
    const d = Date.now() - new Date(iso).getTime();
    const m = Math.floor(d / 60000);
    if (m < 60) return `${m}m ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h ago`;
    const days = Math.floor(h / 24);
    return `${days}d ago`;
  };

  return (
    <section className="max-w-3xl mx-auto py-8">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/[0.08]">
        <p className="text-[10px] tracking-[0.22em] uppercase text-ink-faint">
          Notes from the world
        </p>
        <NoteComposer worldSlug={slug} accent={accent} onPublished={fetchNotes} />
      </div>

      {loading ? (
        <p className="text-[13px] text-ink-faint font-light">Loading...</p>
      ) : notes.length === 0 ? (
        <p className="text-[13px] text-ink-dim font-light">
          No notes yet. Be the first to write about this world.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {notes.map((note) => (
            <div
              key={note.id}
              className="glass rounded-xl p-5 group"
            >
              <div className="flex items-center gap-2 mb-2.5">
                <span
                  className="size-5 rounded-full flex items-center justify-center text-[9px] font-medium shrink-0"
                  style={{ background: accent + "33", color: accent }}
                >
                  {(note.author?.display_name?.[0] ?? "?").toUpperCase()}
                </span>
                <span className="text-[11.5px] text-ink-dim">
                  {note.author?.display_name ?? "Explorer"}
                </span>
                <span className="text-[10.5px] text-ink-faint">
                  {timeAgo(note.created_at)}
                </span>
              </div>
              <h3 className="font-serif text-[17px] leading-tight mb-2">
                {note.title}
              </h3>
              <p className="text-[13.5px] font-light text-ink-dim leading-relaxed line-clamp-4">
                {note.body}
              </p>
              <div className="mt-3 pt-2.5 border-t border-white/[0.06]">
                <ResonanceButton targetType="note" targetId={note.id} accent={accent} />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
