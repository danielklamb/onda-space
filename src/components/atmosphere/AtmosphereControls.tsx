"use client";

import { useEffect, useState } from "react";
import { playWorldAmbience } from "@/lib/ambience";
import { useSettings } from "@/lib/settings";

/** "Enter the atmosphere" replay + sound toggle, shown in a world's hero. */
export function AtmosphereControls({ slug }: { slug: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const atmosphereSound = useSettings((s) => s.atmosphereSound);
  const toggle = useSettings((s) => s.toggleAtmosphereSound);

  return (
    <div className="flex items-center gap-2.5 mt-6">
      <button
        className="pressable btn-ghost !py-2 !px-4 text-[13px]"
        onClick={() => playWorldAmbience(slug)}
      >
        ⟡ Enter the atmosphere
      </button>
      {mounted && (
        <button
          className={`chip pressable ${atmosphereSound ? "" : "opacity-50"}`}
          onClick={toggle}
          aria-pressed={atmosphereSound}
          title="World entry sound"
        >
          {atmosphereSound ? "🔊" : "🔇"} atmos sound
        </button>
      )}
    </div>
  );
}
