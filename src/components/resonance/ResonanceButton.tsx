"use client";

import { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/lib/auth";
import { createClient } from "@/lib/supabase/client";

interface ResonanceButtonProps {
  targetType: "world" | "note";
  targetId: string;
  accent: string;
}

export function ResonanceButton({ targetType, targetId, accent }: ResonanceButtonProps) {
  const user = useAuth((s) => s.user);
  const [count, setCount] = useState(0);
  const [resonated, setResonated] = useState(false);
  const [animating, setAnimating] = useState(false);

  const fetchState = useCallback(async () => {
    const supabase = createClient();

    const { count: total } = await supabase
      .from("resonance")
      .select("*", { count: "exact", head: true })
      .eq("target_type", targetType)
      .eq("target_id", targetId);
    setCount(total ?? 0);

    if (user) {
      const { data } = await supabase
        .from("resonance")
        .select("user_id")
        .eq("user_id", user.id)
        .eq("target_type", targetType)
        .eq("target_id", targetId)
        .maybeSingle();
      setResonated(!!data);
    }
  }, [targetType, targetId, user]);

  useEffect(() => {
    fetchState();
  }, [fetchState]);

  const toggle = async () => {
    if (!user) return;
    const supabase = createClient();

    if (resonated) {
      setResonated(false);
      setCount((c) => Math.max(0, c - 1));
      await supabase
        .from("resonance")
        .delete()
        .eq("user_id", user.id)
        .eq("target_type", targetType)
        .eq("target_id", targetId);
    } else {
      setResonated(true);
      setCount((c) => c + 1);
      setAnimating(true);
      setTimeout(() => setAnimating(false), 400);
      await supabase.from("resonance").insert({
        user_id: user.id,
        target_type: targetType,
        target_id: targetId,
      });
    }
  };

  return (
    <button
      onClick={toggle}
      disabled={!user}
      className="pressable flex items-center gap-1.5 text-[12px] transition-colors disabled:opacity-40"
      style={{ color: resonated ? accent : "var(--ink-faint)" }}
      title={user ? (resonated ? "Remove resonance" : "Resonate") : "Sign in to resonate"}
    >
      <span
        className="text-[14px]"
        style={{
          transform: animating ? "scale(1.3)" : "scale(1)",
          transition: "transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {resonated ? "♥" : "♡"}
      </span>
      {count > 0 && (
        <span className="tabular-nums">{count} resonates</span>
      )}
    </button>
  );
}
