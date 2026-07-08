"use client";

import { useEffect, useRef } from "react";
import { ONDA_PREVIEW_PLAY_EVENT, usePlayer } from "@/lib/player";

function playbackMessage(error: unknown) {
  if (error instanceof DOMException && error.name === "NotAllowedError") {
    return "Preview blocked by the browser. Tap play again to start audio.";
  }
  if (error instanceof Error && error.message) {
    return `Preview could not start: ${error.message}`;
  }
  return "Preview could not start in this browser.";
}

/** The single hidden <audio> element behind the whole site. */
export function AudioEngine() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const track = usePlayer((s) => s.track);
  const isPlaying = usePlayer((s) => s.isPlaying);
  const { next, _setProgress, _setPlaying, _setPlaybackError } = usePlayer();

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const playNow = (previewUrl: string) => {
      if (audio.src !== previewUrl) {
        audio.src = previewUrl;
        audio.currentTime = 0;
        audio.load();
      }
      audio
        .play()
        .then(() => {
          _setPlaying(true);
          _setPlaybackError(null);
        })
        .catch((error: unknown) => {
          _setPlaying(false);
          _setPlaybackError(playbackMessage(error));
        });
    };

    const handlePlayRequest = (event: Event) => {
      const { previewUrl } = (event as CustomEvent<{ previewUrl?: string }>).detail ?? {};
      if (previewUrl) playNow(previewUrl);
    };

    window.addEventListener(ONDA_PREVIEW_PLAY_EVENT, handlePlayRequest);
    return () => window.removeEventListener(ONDA_PREVIEW_PLAY_EVENT, handlePlayRequest);
  }, [_setPlaybackError, _setPlaying]);

  // load + play/pause in response to store changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !track?.previewUrl) return;
    if (audio.src !== track.previewUrl) {
      audio.src = track.previewUrl;
      audio.currentTime = 0;
      audio.load();
    }
    if (isPlaying) {
      audio
        .play()
        .then(() => _setPlaybackError(null))
        .catch((error: unknown) => {
          _setPlaying(false);
          _setPlaybackError(playbackMessage(error));
        });
    } else {
      audio.pause();
    }
  }, [track?.previewUrl, isPlaying, _setPlaybackError, _setPlaying, track]);

  return (
    <audio
      ref={audioRef}
      onTimeUpdate={(e) => {
        const a = e.currentTarget;
        _setProgress(a.currentTime, a.duration || 30);
      }}
      onEnded={next}
      onError={(e) => {
        const message = e.currentTarget.error?.message || "Preview failed to load.";
        _setPlaying(false);
        _setPlaybackError(message);
      }}
      preload="metadata"
      className="hidden"
    />
  );
}
