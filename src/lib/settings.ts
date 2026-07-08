"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Settings {
  /** entry ambience + environmental sound */
  atmosphereSound: boolean;
  toggleAtmosphereSound: () => void;
}

export const useSettings = create<Settings>()(
  persist(
    (set) => ({
      atmosphereSound: true,
      toggleAtmosphereSound: () =>
        set((s) => ({ atmosphereSound: !s.atmosphereSound })),
    }),
    { name: "onda-settings" }
  )
);
