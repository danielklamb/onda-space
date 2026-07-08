"use client";

import { useState, useRef, useEffect } from "react";
import { useAuth } from "@/lib/auth";
import { SignInModal } from "./SignInModal";

export function UserMenu() {
  const user = useAuth((s) => s.user);
  const profile = useAuth((s) => s.profile);
  const loading = useAuth((s) => s.loading);
  const signOut = useAuth((s) => s.signOut);
  const [showSignIn, setShowSignIn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [menuOpen]);

  if (loading) return null;

  if (!user) {
    return (
      <>
        <button
          onClick={() => setShowSignIn(true)}
          className="pressable px-2.5 py-1 rounded-md hover:bg-white/[0.06] text-[12px] text-ink-faint hover:text-ink"
        >
          Sign in
        </button>
        <SignInModal open={showSignIn} onClose={() => setShowSignIn(false)} />
      </>
    );
  }

  const initial = (profile?.display_name?.[0] ?? user.email?.[0] ?? "?").toUpperCase();

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="pressable size-7 rounded-full flex items-center justify-center text-[11px] font-medium"
        style={{
          background: "var(--sp-violet)",
          color: "white",
        }}
        title={profile?.display_name ?? user.email ?? "Account"}
      >
        {profile?.avatar_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={profile.avatar_url}
            alt=""
            className="size-7 rounded-full object-cover"
          />
        ) : (
          initial
        )}
      </button>

      {menuOpen && (
        <div
          className="absolute right-0 top-full mt-2 glass-heavy rounded-xl overflow-hidden min-w-[180px] py-1.5"
          style={{ boxShadow: "var(--shadow-window)" }}
        >
          <div className="px-3.5 py-2 border-b border-white/[0.07]">
            <p className="text-[12px] font-medium truncate">
              {profile?.display_name ?? "Explorer"}
            </p>
            <p className="text-[10.5px] text-ink-faint truncate">{user.email}</p>
          </div>
          <button
            onClick={() => {
              setMenuOpen(false);
              signOut();
            }}
            className="w-full text-left px-3.5 py-2 text-[12px] text-ink-dim hover:text-ink hover:bg-white/[0.05] transition-colors"
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}
