/**
 * Per-world hub data: watch (historic videos/sets/docs), merch (new +
 * vintage), community pulse (subreddit), and follow/alert links.
 * Video ids are oEmbed-verified; entries without an id use a YouTube
 * search URL that can never 404.
 */

export interface HubVideo {
  /** verified YouTube id — renders thumbnail + direct link */
  id?: string;
  /** fallback: youtube search query */
  search?: string;
  title: string;
  note: string;
  kind: "video" | "live" | "doc";
}

export interface HubLink {
  label: string;
  url: string;
}

export interface WorldHub {
  /** live RSS pulse source; null → curated links only */
  subreddit: string | null;
  communityLinks: HubLink[];
  videos: HubVideo[];
  merchOfficial: HubLink[];
  merchVintage: HubLink[];
  follow: HubLink[];
}

const yt = (q: string) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
const grailed = (q: string) =>
  `https://www.grailed.com/shop?query=${encodeURIComponent(q)}`;
const ebay = (q: string) =>
  `https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent(q)}`;
const etsy = (q: string) =>
  `https://www.etsy.com/search?q=${encodeURIComponent(q)}`;
const tm = (q: string) =>
  `https://www.ticketmaster.com/search?q=${encodeURIComponent(q)}`;
const bit = (q: string) =>
  `https://www.bandsintown.com/searchSuggestions?searchTerm=${encodeURIComponent(q)}`;

export const HUBS: Record<string, WorldHub> = {
  "daft-punk": {
    subreddit: "DaftPunk",
    communityLinks: [
      { label: "r/DaftPunk — the archive of the robots", url: "https://www.reddit.com/r/DaftPunk/top/?t=all" },
    ],
    videos: [
      { id: "DuDX6wNfjqc", title: "Epilogue", note: "The 2021 farewell — one robot walks into the desert", kind: "doc" },
      { id: "FGBhQbmPwH8", title: "One More Time", note: "Interstella 5555 — the anime planet where the music lives", kind: "video" },
      { id: "gAjR4_CbPpQ", title: "Harder, Better, Faster, Stronger", note: "Four hands, one screen — the video that memed itself immortal", kind: "video" },
      { id: "K0HSD_i2DvA", title: "Around the World", note: "Michel Gondry choreographs the loop itself", kind: "video" },
      { id: "mmi60Bd4jSs", title: "Da Funk", note: "Spike Jonze puts a dog-man in New York; French house goes global", kind: "video" },
      { search: "daft punk alive 2007 full set", title: "Alive 2007 — the pyramid", note: "Widely held to be the greatest electronic live show ever staged", kind: "live" },
    ],
    merchOfficial: [
      { label: "Official store", url: "https://daftpunk.com" },
    ],
    merchVintage: [
      { label: "Vintage tees on Grailed", url: grailed("daft punk vintage") },
      { label: "Tour-era finds on eBay", url: ebay("daft punk vintage shirt") },
      { label: "Helmet art & prints on Etsy", url: etsy("daft punk poster") },
    ],
    follow: [
      { label: "Tour alerts (Bandsintown)", url: "https://www.bandsintown.com/a/2732-daft-punk" },
      { label: "Official site / mailing list", url: "https://daftpunk.com" },
    ],
  },
  "grateful-dead": {
    subreddit: "gratefuldead",
    communityLinks: [
      { label: "r/gratefuldead — the eternal lot", url: "https://www.reddit.com/r/gratefuldead/top/?t=all" },
      { label: "Archive.org — 17,000+ free live shows", url: "https://archive.org/details/GratefulDead" },
    ],
    videos: [
      { id: "luAqu8VX5wo", title: "Scarlet Begonias → Fire on the Mountain — Cornell 5/8/77", note: "The most famous tape in Dead history, from the show traders call perfect", kind: "live" },
      { id: "mzvk0fWtCs0", title: "Touch of Grey", note: "The 1987 hit that pulled a whole second generation onto the bus", kind: "video" },
      { search: "long strange trip trailer grateful dead documentary", title: "Long Strange Trip (2017)", note: "The definitive four-hour documentary — start here for the full story", kind: "doc" },
      { search: "grateful dead morning dew europe 72", title: "Morning Dew — Europe '72", note: "Ten minutes of a band walking to the edge and refusing to fall", kind: "live" },
    ],
    merchOfficial: [
      { label: "Official store (dead.net)", url: "https://store.dead.net" },
      { label: "Dead & Company store", url: "https://store.deadandcompany.com" },
    ],
    merchVintage: [
      { label: "Vintage lot tees on Grailed", url: grailed("grateful dead vintage") },
      { label: "Original tour shirts on eBay", url: ebay("grateful dead vintage tour shirt") },
      { label: "Dancing bears everything on Etsy", url: etsy("grateful dead") },
    ],
    follow: [
      { label: "Dead & Company tour dates", url: tm("dead and company") },
      { label: "Tour alerts (Bandsintown)", url: bit("Dead & Company") },
      { label: "dead.net — official news", url: "https://www.dead.net" },
    ],
  },
  jungle: {
    subreddit: null, // no dedicated band subreddit — curated links instead
    communityLinks: [
      { label: "Jungle threads on r/indieheads", url: "https://www.reddit.com/r/indieheads/search/?q=jungle&restrict_sr=1&sort=top" },
      { label: "Back On 74 dance edits — the phenomenon", url: yt("back on 74 dance") },
    ],
    videos: [
      { id: "q3lX2p_Uy9I", title: "Back On 74", note: "THE one-take video — the roller-lit tableau that colonized the internet", kind: "video" },
      { id: "BcsfftwLUf0", title: "Busy Earnin'", note: "The 2014 arrival — bodies in sync behind a single letter J", kind: "video" },
      { id: "7-lWzQd_xeQ", title: "Keep Moving", note: "Instruction and philosophy in three syllables", kind: "video" },
      { search: "jungle glastonbury 2024 full set", title: "Glastonbury 2024 — full set", note: "The seven-piece live machine at full power", kind: "live" },
    ],
    merchOfficial: [
      { label: "Official store", url: "https://store.jungle4eva.com" },
    ],
    merchVintage: [
      { label: "Jungle on Grailed", url: grailed("jungle band") },
      { label: "Tour merch on eBay", url: ebay("jungle band tour shirt") },
    ],
    follow: [
      { label: "Tour alerts (Bandsintown)", url: "https://www.bandsintown.com/a/5407004-jungle" },
      { label: "Tickets (Ticketmaster)", url: tm("jungle") },
      { label: "Official site / mailing list", url: "https://www.jungle4eva.com" },
    ],
  },
  yeat: {
    subreddit: "Yeat",
    communityLinks: [
      { label: "r/Yeat — leaks, lore, and the timeline", url: "https://www.reddit.com/r/Yeat/top/?t=all" },
      { label: "Unreleased tracker discussions", url: "https://www.reddit.com/r/Yeat/search/?q=unreleased&restrict_sr=1&sort=top" },
    ],
    videos: [
      { search: "yeat get busy official video", title: "Gët Busy", note: "The bell heard around the timeline — the TikTok-era breakout", kind: "video" },
      { search: "yeat talk official video", title: "Talk", note: "AftërLyfe's spearhead, twizzy at full velocity", kind: "video" },
      { search: "yeat 2093 experience", title: "The 2093 rollout", note: "A concept album staged like a transmission from the future", kind: "doc" },
      { search: "yeat on the radar interview", title: "Interviews & rare appearances", note: "He doesn't explain himself often — these are the exceptions", kind: "doc" },
    ],
    merchOfficial: [
      { label: "Official store", url: "https://shop.yeat.us" },
    ],
    merchVintage: [
      { label: "Yeat pieces on Grailed", url: grailed("yeat") },
      { label: "Tour merch on eBay", url: ebay("yeat tour merch") },
    ],
    follow: [
      { label: "Tour alerts (Bandsintown)", url: bit("Yeat") },
      { label: "Tickets (Ticketmaster)", url: tm("yeat") },
    ],
  },
};

export const getHub = (slug: string): WorldHub | undefined => HUBS[slug];
