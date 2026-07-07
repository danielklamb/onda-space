"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type WindowKind = "player" | "transmission";

export interface OndaWindow {
  id: WindowKind;
  title: string;
  x: number;
  y: number;
  z: number;
  open: boolean;
  minimized: boolean;
}

const DEFAULTS: Record<WindowKind, Omit<OndaWindow, "z">> = {
  player: {
    id: "player",
    title: "Now Playing",
    x: 40,
    y: 120,
    open: false,
    minimized: false,
  },
  transmission: {
    id: "transmission",
    title: "Daily Transmission",
    x: 96,
    y: 200,
    open: false,
    minimized: false,
  },
};

interface WindowStore {
  windows: Record<WindowKind, OndaWindow>;
  topZ: number;
  openWindow: (id: WindowKind) => void;
  closeWindow: (id: WindowKind) => void;
  minimizeWindow: (id: WindowKind) => void;
  restoreWindow: (id: WindowKind) => void;
  focusWindow: (id: WindowKind) => void;
  moveWindow: (id: WindowKind, x: number, y: number) => void;
}

export const useWindows = create<WindowStore>()(
  persist(
    (set) => ({
      windows: {
        player: { ...DEFAULTS.player, z: 1 },
        transmission: { ...DEFAULTS.transmission, z: 2 },
      },
      topZ: 2,
      openWindow: (id) =>
        set((s) => ({
          topZ: s.topZ + 1,
          windows: {
            ...s.windows,
            [id]: { ...s.windows[id], open: true, minimized: false, z: s.topZ + 1 },
          },
        })),
      closeWindow: (id) =>
        set((s) => ({
          windows: { ...s.windows, [id]: { ...s.windows[id], open: false } },
        })),
      minimizeWindow: (id) =>
        set((s) => ({
          windows: { ...s.windows, [id]: { ...s.windows[id], minimized: true } },
        })),
      restoreWindow: (id) =>
        set((s) => ({
          topZ: s.topZ + 1,
          windows: {
            ...s.windows,
            [id]: { ...s.windows[id], minimized: false, z: s.topZ + 1 },
          },
        })),
      focusWindow: (id) =>
        set((s) => ({
          topZ: s.topZ + 1,
          windows: { ...s.windows, [id]: { ...s.windows[id], z: s.topZ + 1 } },
        })),
      moveWindow: (id, x, y) =>
        set((s) => ({
          windows: { ...s.windows, [id]: { ...s.windows[id], x, y } },
        })),
    }),
    { name: "onda-desk" }
  )
);
