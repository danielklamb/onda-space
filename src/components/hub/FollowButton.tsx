"use client";

import { useEffect, useState } from "react";

/**
 * Follow-a-world. Local for now (localStorage); becomes real alerts
 * (touring near you, presales, drops) with accounts in Phase 2.
 */
export function FollowButton({ slug, artist }: { slug: string; artist: string }) {
  const [mounted, setMounted] = useState(false);
  const [following, setFollowing] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const set = new Set<string>(JSON.parse(localStorage.getItem("onda-follows") ?? "[]"));
      setFollowing(set.has(slug));
    } catch {}
  }, [slug]);

  const toggle = () => {
    try {
      const set = new Set<string>(JSON.parse(localStorage.getItem("onda-follows") ?? "[]"));
      if (set.has(slug)) set.delete(slug);
      else set.add(slug);
      localStorage.setItem("onda-follows", JSON.stringify([...set]));
      setFollowing(set.has(slug));
    } catch {}
  };

  if (!mounted) return null;

  return (
    <button
      onClick={toggle}
      aria-pressed={following}
      className={`pressable ${following ? "btn-primary" : "btn-ghost"} !py-2 !px-4 text-[13px]`}
    >
      {following ? "🔔 Following" : "🔔 Follow this world"}
    </button>
  );
}
