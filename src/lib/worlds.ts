export interface World {
  slug: string;
  artist: string;
  title: string;
  tagline: string;
  accent: string;
  accentB: string;
  scene: string;
  essayLede: string;
  keyTracks: { title: string; album: string }[];
}

export const WORLDS: World[] = [
  {
    slug: "daft-punk",
    artist: "Daft Punk",
    title: "The Robots Who Disappeared",
    tagline: "French touch, anonymity as mythology, and the machines that taught us to feel",
    accent: "#7f77dd",
    accentB: "#378add",
    scene: "French house · Paris → the world",
    essayLede:
      "Two men spent thirty years hiding their faces so the music could become the face. What began as a joke about bad press — 'a daft punky thrash' — became the most disciplined act of world-building in electronic music: helmets, mythology, silence, and a farewell explosion in the desert.",
    keyTracks: [
      { title: "Digital Love", album: "Discovery" },
      { title: "Something About Us", album: "Discovery" },
      { title: "Touch", album: "Random Access Memories" },
      { title: "Alive (Da Funk / Daftendirekt)", album: "Alive 2007" },
    ],
  },
  {
    slug: "grateful-dead",
    artist: "Grateful Dead",
    title: "The First World Ever Built",
    tagline: "Deadheads, tape culture, and the band that invented belonging as a business model",
    accent: "#ef9f27",
    accentB: "#d85a30",
    scene: "Psychedelic Americana · San Francisco 1965 → forever",
    essayLede:
      "Before the internet, before fandoms had names, there was a parking lot outside a Dead show — a mobile city of tapers, vendors, and seekers. The Dead didn't sell records; they gave the music away and sold the world. Every modern fan community is downstream of this.",
    keyTracks: [
      { title: "Ripple", album: "American Beauty" },
      { title: "Scarlet Begonias", album: "From the Mars Hotel" },
      { title: "Box of Rain", album: "American Beauty" },
      { title: "Morning Dew (Live)", album: "Europe '72" },
    ],
  },
  {
    slug: "jungle",
    artist: "Jungle",
    title: "The Collective in Motion",
    tagline: "Modern soul revival, dance as language, and the faceless London collective",
    accent: "#5dcaa5",
    accentB: "#378add",
    scene: "Neo-soul / funk revival · London",
    essayLede:
      "Jungle built their world out of movement — every video a single take of bodies in sync, every song engineered for the moment a room starts moving together. Two producers who hid behind a collective name until the collective became real.",
    keyTracks: [
      { title: "Back On 74", album: "Volcano" },
      { title: "Busy Earnin'", album: "Jungle" },
      { title: "Keep Moving", album: "Loving In Stereo" },
      { title: "Casio", album: "For Ever" },
    ],
  },
  {
    slug: "yeat",
    artist: "Yeat",
    title: "Twizzy Rich: Internet-Native Mythology",
    tagline: "Rage, bells, invented language, and lore built for the feed",
    accent: "#d4537e",
    accentB: "#7f77dd",
    scene: "Rage / trap futurism · Portland → the timeline",
    essayLede:
      "Yeat didn't get discovered; he was compiled — by TikTok edits, leak channels, and a fanbase that treats unreleased files like scripture. He invented his own vocabulary, put a bell in the mix, and built a mythology (twizzy, tonka, the alien arc) that exists natively in internet time.",
    keyTracks: [
      { title: "Out thë way", album: "Lyfë" },
      { title: "Talk", album: "AftërLyfe" },
      { title: "If We Being Rëal", album: "2093" },
      { title: "bigger thën everything", album: "AftërLyfe" },
    ],
  },
];

export const getWorld = (slug: string) => WORLDS.find((w) => w.slug === slug);
