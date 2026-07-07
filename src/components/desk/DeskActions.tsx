"use client";

import { useWindows } from "@/lib/windows";

export function DeskActions() {
  const openWindow = useWindows((s) => s.openWindow);
  return (
    <div className="flex flex-wrap gap-3 mt-8">
      <button className="pressable btn-primary" onClick={() => openWindow("player")}>
        <span aria-hidden>♪</span> Open the player
      </button>
      <button className="pressable btn-ghost" onClick={() => openWindow("transmission")}>
        Today&apos;s transmission
      </button>
    </div>
  );
}
