"use client";

import { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/lib/auth";
import { createClient } from "@/lib/supabase/client";

export function FollowButton({ slug, artist }: { slug: string; artist: string }) {
  const user = useAuth((s) => s.user);
  const [mounted, setMounted] = useState(false);
  const [following, setFollowing] = useState(false);

  const checkFollow = useCallback(async () => {
    if (user) {
      const supabase = createClient();
      const { data } = await supabase
        .from("follows")
        .select("user_id")
        .eq("user_id", user.id)
        .eq("world_slug", slug)
        .maybeSingle();
      setFollowing(!!data);
    } else {
      try {
        const set = new Set<string>(JSON.parse(localStorage.getItem("onda-follows") ?? "[]"));
        setFollowing(set.has(slug));
      } catch {}
    }
  }, [user, slug]);

  useEffect(() => {
    setMounted(true);
    checkFollow();
  }, [checkFollow]);

  const toggle = async () => {
    if (user) {
      const supabase = createClient();
      if (following) {
        setFollowing(false);
        await supabase.from("follows").delete().eq("user_id", user.id).eq("world_slug", slug);
      } else {
        setFollowing(true);
        await supabase.from("follows").insert({ user_id: user.id, world_slug: slug });
      }
    } else {
      try {
        const set = new Set<string>(JSON.parse(localStorage.getItem("onda-follows") ?? "[]"));
        if (set.has(slug)) set.delete(slug);
        else set.add(slug);
        localStorage.setItem("onda-follows", JSON.stringify([...set]));
        setFollowing(set.has(slug));
      } catch {}
    }
  };

  if (!mounted) return null;

  return (
    <button
      onClick={toggle}
      aria-pressed={following}
      className={`pressable ${following ? "btn-primary" : "btn-ghost"} !py-2 !px-4 text-[13px]`}
    >
      {following ? `Following ${artist}` : `Follow ${artist}`}
    </button>
  );
}
