"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Track } from "./tracks";
import { useWindows } from "./windows";

interface PlayerState {
  track: Track | null;
  queue: Track[];
  isPlaying: boolean;
  /** set true after the first explicit user play — required before cues may auto-play */
  armed: boolean;
  /** user preference: let essays cue tracks while scrolling */
  autoCue: boolean;
  currentTime: number;
  duration: number;
  playTrack: (track: Track, queue?: Track[]) => void;
  /** scroll-cue from an essay: only switches if armed + autoCue and it's a new track */
  cueTrack: (track: Track) => void;
  togglePlay: () => void;
  next: () => void;
  setAutoCue: (v: boolean) => void;
  _setProgress: (t: number, d: number) => void;
  _setPlaying: (v: boolean) => void;
}

export const usePlayer = create<PlayerState>()(
  persist(
    (set, get) => ({
      track: null,
      queue: [],
      isPlaying: false,
      armed: false,
      autoCue: true,
      currentTime: 0,
      duration: 0,
      playTrack: (track, queue) => {
        if (!track.previewUrl) {
          if (track.itunesUrl) window.open(track.itunesUrl, "_blank");
          return;
        }
        set({ track, queue: queue ?? get().queue, isPlaying: true, armed: true });
        useWindows.getState().openWindow("player");
      },
      cueTrack: (track) => {
        const s = get();
        if (!s.armed || !s.autoCue || !track.previewUrl) return;
        if (s.track?.id === track.id) return;
        set({ track, isPlaying: true });
      },
      togglePlay: () => {
        const s = get();
        if (!s.track) return;
        set({ isPlaying: !s.isPlaying, armed: true });
      },
      next: () => {
        const s = get();
        if (!s.track || s.queue.length === 0) {
          set({ isPlaying: false });
          return;
        }
        const idx = s.queue.findIndex((t) => t.id === s.track!.id);
        const nxt = s.queue
          .slice(idx + 1)
          .concat(s.queue.slice(0, idx))
          .find((t) => t.previewUrl);
        if (nxt && idx !== -1) set({ track: nxt, isPlaying: true });
        else set({ isPlaying: false });
      },
      setAutoCue: (v) => set({ autoCue: v }),
      _setProgress: (currentTime, duration) => set({ currentTime, duration }),
      _setPlaying: (v) => set({ isPlaying: v }),
    }),
    {
      name: "onda-player",
      partialize: (s) => ({ autoCue: s.autoCue, track: s.track, queue: s.queue }),
    }
  )
);
