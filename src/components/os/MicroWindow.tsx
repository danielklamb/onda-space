"use client";

import { useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrafficLights } from "./TrafficLights";
import { useWindows, type WindowKind } from "@/lib/windows";

interface Props {
  id: WindowKind;
  width?: number;
  children: React.ReactNode;
}

export function MicroWindow({ id, width = 320, children }: Props) {
  const win = useWindows((s) => s.windows[id]);
  const { closeWindow, minimizeWindow, focusWindow, moveWindow, topZ } = useWindows();
  const dragState = useRef<{ startX: number; startY: number; baseX: number; baseY: number } | null>(null);

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      // don't start a drag from the traffic lights
      if ((e.target as HTMLElement).closest("button")) return;
      focusWindow(id);
      dragState.current = { startX: e.clientX, startY: e.clientY, baseX: win.x, baseY: win.y };
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    },
    [focusWindow, id, win.x, win.y]
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      const d = dragState.current;
      if (!d) return;
      const x = Math.max(8, Math.min(window.innerWidth - 80, d.baseX + e.clientX - d.startX));
      const y = Math.max(52, Math.min(window.innerHeight - 60, d.baseY + e.clientY - d.startY));
      moveWindow(id, x, y);
    },
    [id, moveWindow]
  );

  const onPointerUp = useCallback(() => {
    dragState.current = null;
  }, []);

  const focused = win.z === topZ;

  return (
    <AnimatePresence>
      {win.open && !win.minimized && (
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 24 }}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
          className="glass-heavy fixed rounded-[14px] overflow-hidden"
          style={{
            left: win.x,
            top: win.y,
            width,
            zIndex: 100 + win.z,
            boxShadow: focused ? "var(--shadow-window-focus)" : "var(--shadow-window)",
            borderColor: focused ? "var(--glass-border-focus)" : "var(--glass-border)",
          }}
          onPointerDown={() => focusWindow(id)}
        >
          <div
            className="window-titlebar flex items-center px-3.5 h-9 cursor-grab active:cursor-grabbing select-none border-b border-white/[0.07]"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
          >
            <TrafficLights
              onClose={() => closeWindow(id)}
              onMinimize={() => minimizeWindow(id)}
            />
            <span className="flex-1 text-center text-[11px] tracking-[0.14em] uppercase text-ink-faint font-medium pr-[52px]">
              {win.title}
            </span>
          </div>
          <div>{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
