// Seed src/data/tracks.json with 30s preview URLs + artwork from the iTunes Search API.
// Usage: node scripts/seed-tracks.mjs
import { writeFileSync, mkdirSync } from "node:fs";

const WANTED = {
  "daft-punk": {
    artist: "Daft Punk",
    tracks: [
      { title: "Digital Love", album: "Discovery" },
      { title: "Something About Us", album: "Discovery" },
      { title: "Touch", album: "Random Access Memories" },
      { title: "Da Funk", album: "Homework" },
    ],
  },
  "grateful-dead": {
    artist: "Grateful Dead",
    tracks: [
      { title: "Ripple", album: "American Beauty" },
      { title: "Scarlet Begonias", album: "From the Mars Hotel" },
      { title: "Box of Rain", album: "American Beauty" },
      { title: "Morning Dew", album: "Europe '72" },
    ],
  },
  jungle: {
    artist: "Jungle",
    tracks: [
      { title: "Back On 74", album: "Volcano" },
      { title: "Busy Earnin'", album: "Jungle" },
      { title: "Keep Moving", album: "Loving In Stereo" },
      { title: "Casio", album: "For Ever" },
    ],
  },
  yeat: {
    artist: "Yeat",
    tracks: [
      { title: "Out thë way", album: "Lyfë" },
      { title: "Talk", album: "AftërLyfe" },
      { title: "If We Being Rëal", album: "2093" },
      { title: "bigger thën everything", album: "AftërLyfe" },
    ],
  },
};

const norm = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]/g, "");

const deaccent = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "");

async function findTrack(artist, title) {
  const term = encodeURIComponent(deaccent(`${artist} ${title}`));
  const url = `https://itunes.apple.com/search?term=${term}&entity=song&limit=10`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`iTunes ${res.status} for ${title}`);
  const data = await res.json();
  const wantArtist = norm(artist);
  const wantTitle = norm(title);
  const candidates = data.results.filter(
    (r) => norm(r.artistName).includes(wantArtist) && r.previewUrl
  );
  // prefer exact-ish title match, then shortest title (avoids remixes/live)
  candidates.sort((a, b) => {
    const aExact = norm(a.trackName).startsWith(wantTitle) ? 0 : 1;
    const bExact = norm(b.trackName).startsWith(wantTitle) ? 0 : 1;
    if (aExact !== bExact) return aExact - bExact;
    return a.trackName.length - b.trackName.length;
  });
  return candidates[0] ?? null;
}

// Fallback for stylized titles (Yeat's umlauts): find the album, then match
// the track by normalized title within the album's full track list.
async function findViaAlbum(artist, title, album) {
  const term = encodeURIComponent(deaccent(`${artist} ${album}`));
  const res = await fetch(
    `https://itunes.apple.com/search?term=${term}&entity=album&limit=5`
  );
  if (!res.ok) return null;
  const wantArtist = norm(artist);
  const albums = (await res.json()).results.filter((a) =>
    norm(a.artistName).includes(wantArtist)
  );
  const wantTitle = norm(title);
  for (const a of albums) {
    const lookup = await fetch(
      `https://itunes.apple.com/lookup?id=${a.collectionId}&entity=song&limit=200`
    );
    if (!lookup.ok) continue;
    const songs = (await lookup.json()).results.filter(
      (r) => r.wrapperType === "track" && r.previewUrl
    );
    const hit = songs.find((s) => norm(s.trackName).startsWith(wantTitle));
    if (hit) return hit;
    await new Promise((r) => setTimeout(r, 400));
  }
  return null;
}

const out = {};
for (const [slug, { artist, tracks }] of Object.entries(WANTED)) {
  out[slug] = [];
  for (const t of tracks) {
    let hit = await findTrack(artist, t.title);
    if (!hit) hit = await findViaAlbum(artist, t.title, t.album);
    if (!hit) {
      console.warn(`MISS  ${artist} — ${t.title}`);
      out[slug].push({ title: t.title, artist, album: t.album, previewUrl: null });
      continue;
    }
    console.log(`OK    ${artist} — ${hit.trackName}`);
    out[slug].push({
      id: `${slug}-${norm(t.title)}`,
      title: t.title,
      matchedTitle: hit.trackName,
      artist,
      album: hit.collectionName ?? t.album,
      previewUrl: hit.previewUrl,
      artworkUrl: hit.artworkUrl100?.replace("100x100", "600x600") ?? null,
      itunesUrl: hit.trackViewUrl ?? null,
      durationMs: hit.trackTimeMillis ?? null,
    });
    await new Promise((r) => setTimeout(r, 400)); // be polite to the API
  }
}

mkdirSync("src/data", { recursive: true });
writeFileSync("src/data/tracks.json", JSON.stringify(out, null, 2));
console.log("\nWrote src/data/tracks.json");
