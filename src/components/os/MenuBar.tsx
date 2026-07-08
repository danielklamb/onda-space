"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useWindows } from "@/lib/windows";

function Clock() {
  const [now, setNow] = useState<string>("");
  useEffect(() => {
    const tick = () =>
      setNow(
        new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
      );
    tick();
    const t = setInterval(tick, 15_000);
    return () => clearInterval(t);
  }, []);
  return <span className="tabular-nums">{now}</span>;
}

export function MenuBar() {
  const openWindow = useWindows((s) => s.openWindow);

  return (
    <header className="glass fixed top-0 inset-x-0 z-[500] h-12 flex items-center px-4 gap-1 border-x-0 border-t-0">
      <Link
        href="/"
        className="pressable font-serif italic text-[15px] tracking-wide px-2.5 py-1 rounded-md hover:bg-white/[0.06]"
      >
        Onda
      </Link>
      <nav className="flex items-center gap-0.5 text-[13px] text-ink-dim ml-2">
        <Link href="/worlds/daft-punk" className="pressable px-2.5 py-1 rounded-md hover:bg-white/[0.06] hover:text-ink">
          Worlds
        </Link>
        <Link href="/frequencies/late-night-thinkers" className="pressable px-2.5 py-1 rounded-md hover:bg-white/[0.06] hover:text-ink">
          Frequencies
        </Link>
        <Link href="/journal/manifesto" className="pressable px-2.5 py-1 rounded-md hover:bg-white/[0.06] hover:text-ink">
          Journal
        </Link>
        <Link href="/system" className="pressable px-2.5 py-1 rounded-md hover:bg-white/[0.06] hover:text-ink">
          System
        </Link>
      </nav>
      <div className="flex-1" />
      <button
        onClick={() => window.dispatchEvent(new Event("onda:open-palette"))}
        className="pressable px-2.5 py-1 rounded-md hover:bg-white/[0.06] text-[12px] text-ink-faint hover:text-ink hidden sm:inline-flex items-center gap-1.5"
        aria-label="Open search"
      >
        Search <span className="chip !py-0 !px-1.5 text-[10px]">⌘K</span>
      </button>
      <button
        onClick={() => openWindow("player")}
        className="pressable px-2.5 py-1 rounded-md hover:bg-white/[0.06] text-[13px] text-ink-dim hover:text-ink"
        aria-label="Open Now Playing"
      >
        ♪
      </button>
      <span className="text-[12px] text-ink-faint px-2">
        <Clock />
      </span>
    </header>
  );
}
