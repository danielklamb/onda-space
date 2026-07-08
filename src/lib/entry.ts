"use client";

import { create } from "zustand";

interface EntryTarget {
  slug: string;
  artist: string;
  title: string;
  accent: string;
  accentB: string;
}

interface EntryState {
  entering: EntryTarget | null;
  startEntry: (t: EntryTarget) => void;
  finishEntry: () => void;
}

export const useEntry = create<EntryState>((set) => ({
  entering: null,
  startEntry: (t) => set({ entering: t }),
  finishEntry: () => set({ entering: null }),
}));
