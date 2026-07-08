"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { WORLDS } from "@/lib/worlds";

/**
 * Sticky world-switcher tabs — sits just below the MenuBar on all world pages.
 * Lets you jump between worlds without going back to the terminal.
 */
export function WorldNav() {
  const pathname = usePathname();

  return (
    <div
      className="glass fixed inset-x-0 z-[490] flex items-center px-4 gap-0.5 border-t-0 border-x-0"
      style={{ top: "48px", height: "38px" }}
    >
      <Link
        href="/worlds"
        className={`pressable px-2.5 py-1 rounded-md text-[11px] tracking-[0.1em] uppercase transition-colors ${
          pathname === "/worlds"
            ? "text-ink"
            : "text-ink-faint hover:text-ink-dim"
        }`}
      >
        ◈ Terminal
      </Link>
      <span className="w-px h-3 bg-white/[0.1] mx-1" />
      {WORLDS.map((w) => {
        const active = pathname === `/worlds/${w.slug}`;
        return (
          <Link
            key={w.slug}
            href={`/worlds/${w.slug}`}
            className="pressable relative px-2.5 py-1 rounded-md text-[12px] transition-colors"
            style={{ color: active ? w.accent : undefined }}
          >
            <span className={active ? "" : "text-ink-faint hover:text-ink-dim"}>
              {w.artist}
            </span>
            {active && (
              <span
                className="absolute bottom-0.5 inset-x-2.5 h-[1.5px] rounded-full"
                style={{ background: w.accent }}
              />
            )}
          </Link>
        );
      })}
    </div>
  );
}
