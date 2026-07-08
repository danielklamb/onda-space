"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/lib/auth";
import { TrafficLights } from "@/components/os/TrafficLights";

export function SignInModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const signInWithMagicLink = useAuth((s) => s.signInWithMagicLink);
  const signInWithGoogle = useAuth((s) => s.signInWithGoogle);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    setError(null);
    const { error: err } = await signInWithMagicLink(email.trim());
    setLoading(false);
    if (err) setError(err);
    else setSent(true);
  };

  const handleClose = () => {
    setEmail("");
    setSent(false);
    setError(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[900] bg-black/55 flex items-center justify-center p-4"
          style={{ backdropFilter: "blur(10px)" }}
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.94, y: 14 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 10 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="glass-heavy rounded-[14px] overflow-hidden w-full max-w-sm"
            style={{ boxShadow: "var(--shadow-window-focus)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="window-titlebar flex items-center px-3.5 h-9 border-b border-white/[0.07]">
              <TrafficLights onClose={handleClose} onMinimize={handleClose} />
              <span className="flex-1 text-center text-[11px] tracking-[0.14em] uppercase text-ink-faint font-medium pr-[52px]">
                Sign in to Onda
              </span>
            </div>

            <div className="p-6">
              {sent ? (
                <div className="text-center py-4">
                  <p className="text-[15px] font-medium mb-2">Check your email</p>
                  <p className="text-[13px] text-ink-dim font-light">
                    We sent a magic link to <strong>{email}</strong>. Click it to sign in.
                  </p>
                </div>
              ) : (
                <>
                  <p className="text-[14px] text-ink-dim font-light mb-5 leading-relaxed">
                    Sign in to save notes, resonate with worlds, and follow artists.
                  </p>

                  <button
                    onClick={signInWithGoogle}
                    className="pressable btn-ghost w-full !py-2.5 text-[13px] mb-3 flex items-center justify-center gap-2"
                  >
                    <svg className="size-4" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="currentColor"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    Continue with Google
                  </button>

                  <div className="flex items-center gap-3 my-4">
                    <div className="flex-1 h-px bg-white/[0.08]" />
                    <span className="text-[10px] tracking-[0.14em] uppercase text-ink-faint">
                      or
                    </span>
                    <div className="flex-1 h-px bg-white/[0.08]" />
                  </div>

                  <form onSubmit={handleMagicLink}>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full bg-white/[0.06] border border-white/[0.1] rounded-lg px-3.5 py-2.5 text-[13px] placeholder:text-ink-faint focus:outline-none focus:border-white/[0.2] transition-colors"
                      autoFocus
                    />
                    {error && (
                      <p className="text-[12px] mt-2" style={{ color: "var(--sp-rose)" }}>
                        {error}
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={loading || !email.trim()}
                      className="pressable btn-primary w-full !py-2.5 text-[13px] mt-3 disabled:opacity-40"
                    >
                      {loading ? "Sending..." : "Send magic link"}
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
