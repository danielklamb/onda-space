import catalog from "@/data/tracks.json";

export interface Track {
  id: string;
  title: string;
  matchedTitle?: string;
  artist: string;
  album: string;
  previewUrl: string | null;
  artworkUrl?: string | null;
  itunesUrl?: string | null;
  durationMs?: number | null;
}

export const TRACKS: Record<string, Track[]> = catalog as Record<string, Track[]>;

export const tracksForWorld = (slug: string): Track[] => TRACKS[slug] ?? [];

export const findTrackById = (id: string): Track | undefined => {
  for (const list of Object.values(TRACKS)) {
    const hit = list.find((t) => t.id === id);
    if (hit) return hit;
  }
  return undefined;
};
