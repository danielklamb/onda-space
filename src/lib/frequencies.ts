import { findTrackById, type Track } from "./tracks";

export interface Frequency {
  slug: string;
  name: string;
  hue: string;
  hueB: string;
  description: string;
  trackIds: string[];
}

export const FREQUENCIES: Frequency[] = [
  {
    slug: "late-night-thinkers",
    name: "Late-Night Thinkers",
    hue: "#7f77dd",
    hueB: "#378add",
    description:
      "For the hours when the feed goes quiet and the mind doesn't. Songs that hold a thought with you instead of interrupting it — machines remembering touch, quiet apocalypses, love addressed to nobody in particular.",
    trackIds: [
      "daft-punk-somethingaboutus",
      "yeat-ifwebeingreal",
      "daft-punk-touch",
      "grateful-dead-boxofrain",
    ],
  },
  {
    slug: "emotional-processors",
    name: "Music for Emotional Processors",
    hue: "#d4537e",
    hueB: "#ef9f27",
    description:
      "You don't listen to feel better. You listen to feel accurately. These songs do the sorting — grief that resolves into gratitude, joy with an engine of longing underneath, motion as a way of metabolizing everything else.",
    trackIds: [
      "grateful-dead-ripple",
      "jungle-keepmoving",
      "daft-punk-digitallove",
      "jungle-backon74",
    ],
  },
];

export const getFrequency = (slug: string) =>
  FREQUENCIES.find((f) => f.slug === slug);

export const frequencyTracks = (f: Frequency): Track[] =>
  f.trackIds
    .map((id) => findTrackById(id))
    .filter((t): t is Track => Boolean(t));
