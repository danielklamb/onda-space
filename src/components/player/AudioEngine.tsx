"use client";

import { useEffect, useRef } from "react";
import { usePlayer } from "@/lib/player";

/** The single hidden <audio> element behind the whole site. */
export function AudioEngine() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const track = usePlayer((s) => s.track);
  const isPlaying = usePlayer((s) => s.isPlaying);
  const { next, _setProgress, _setPlaying } = usePlayer();

  // load + play/pause in response to store changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !track?.previewUrl) return;
    if (audio.src !== track.previewUrl) {
      audio.src = track.previewUrl;
      audio.currentTime = 0;
    }
    if (isPlaying) {
      audio.play().catch(() => _setPlaying(false)); // autoplay policy: revert UI
    } else {
      audio.pause();
    }
  }, [track?.previewUrl, isPlaying, _setPlaying, track]);

  return (
    <audio
      ref={audioRef}
      onTimeUpdate={(e) => {
        const a = e.currentTarget;
        _setProgress(a.currentTime, a.duration || 30);
      }}
      onEnded={next}
      preload="none"
      className="hidden"
    />
  );
}
