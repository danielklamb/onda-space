/**
 * The Lore Board: visual artifacts that define each world — keystone
 * moments, controversies, eras, scenes. Images are hotlinked from
 * Wikimedia Commons (or Apple/YouTube for artwork/stills) and credited
 * in the caption, per source license.
 */

export type ArtifactKind = "keystone" | "controversy" | "era" | "scene" | "artifact";

export interface Artifact {
  kind: ArtifactKind;
  title: string;
  year: string;
  story: string;
  image: string;
  credit: string;
  /** where to go deeper */
  source?: { label: string; url: string };
}

export const KIND_META: Record<ArtifactKind, { label: string; hue: string }> = {
  keystone: { label: "Keystone", hue: "var(--sp-amber)" },
  controversy: { label: "Controversy", hue: "var(--sp-rose)" },
  era: { label: "Era", hue: "var(--sp-violet)" },
  scene: { label: "Scene", hue: "var(--sp-mint)" },
  artifact: { label: "Artifact", hue: "var(--sp-blue)" },
};

export const ARTIFACTS: Record<string, Artifact[]> = {
  "daft-punk": [
    {
      kind: "keystone",
      title: "The Pyramid — Coachella 2006",
      year: "2006",
      story:
        "Booked for a rumored $300k when they hadn't toured in nine years, Daft Punk appeared inside a glowing pyramid and compressed the future of live electronic music into 75 minutes. People who were in that tent still describe it like a religious event. Every EDM stage of the next two decades is descended from this one design decision.",
      image: "https://upload.wikimedia.org/wikipedia/commons/5/59/Daft_punk_at_coachella.jpg",
      credit: "Photo: Marcelo Teson, CC BY 2.0, via Wikimedia Commons",
      source: { label: "Watch: Alive 2007", url: "https://www.youtube.com/results?search_query=daft+punk+alive+2007+full+set" },
    },
    {
      kind: "era",
      title: "The robots on stage",
      year: "2007",
      story:
        "The mythology: on September 9, 1999, a sampler exploded in their studio and the two producers woke up as machines. The reality: the greatest anonymity strategy in pop history. From Discovery onward there were no faces to age, no celebrity to consume — only chrome, and the music underneath it.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Daft_Punk_%40_Oxegen_07.jpg/1280px-Daft_Punk_%40_Oxegen_07.jpg",
      credit: "Photo: KarmDeji, public domain, via Wikimedia Commons",
    },
    {
      kind: "controversy",
      title: "Human After All — panned, then avenged",
      year: "2005–2007",
      story:
        "Recorded in six weeks, Human After All was savaged as lazy and repetitive — the moment the critics decided the robots were finished. Then Alive 2007 chopped those same 'failed' songs into the greatest live electronic album ever made, and the record was retroactively understood as raw material for a masterpiece. The lesson the fanbase never forgot: trust the long game.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Daft_punk_summercase_2006.jpg/1280px-Daft_punk_summercase_2006.jpg",
      credit: "Photo: Papouten, CC BY-SA 4.0, via Wikimedia Commons",
      source: { label: "The redemption arc — r/DaftPunk", url: "https://www.reddit.com/r/DaftPunk/search/?q=human+after+all&restrict_sr=1&sort=top" },
    },
    {
      kind: "era",
      title: "Random Access Memories — the human turn",
      year: "2013",
      story:
        "Everyone had copied the sound, so they abandoned it: session legends, real rooms, disco's original architects. Get Lucky became the song of the summer and RAM took Album of the Year at the Grammys — two robots winning music's most human award. It was also the last album. They knew.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Daft_Punk_in_2013_2.jpg/1280px-Daft_Punk_in_2013_2.jpg",
      credit: "Photo: Sony Music Entertainment, CC BY 4.0, via Wikimedia Commons",
      source: { label: "Watch: Epilogue", url: "https://www.youtube.com/watch?v=DuDX6wNfjqc" },
    },
  ],
  "grateful-dead": [
    {
      kind: "keystone",
      title: "Cornell — Barton Hall, 5/8/77",
      year: "1977",
      story:
        "A college gym show that became the most traded tape in music history. Nobody fully agrees on why this night — the sound, the Scarlet→Fire, the snow in May — but 'Cornell '77' became shorthand for perfection, added to the Library of Congress registry. The keystone fact: it survived because fans were allowed to record it.",
      image: "https://upload.wikimedia.org/wikipedia/commons/6/6b/Grateful_Dead_%281970%29.png",
      credit: "Photo: Herb Greene, public domain, via Wikimedia Commons",
      source: { label: "Listen: 5/8/77 on Archive.org", url: "https://archive.org/details/gd1977-05-08.shure57.stevenson.29303.flac16" },
    },
    {
      kind: "artifact",
      title: "The Wall of Sound",
      year: "1974",
      story:
        "Six hundred speakers, 26,000 watts, the largest sound system ever built — designed by their LSD-chemist-turned-engineer Owsley 'Bear' Stanley so every fan heard exactly what the band heard. It was so expensive to haul that it drove them off the road for two years. The Dead almost bankrupted themselves for fidelity. That's the whole ethos in one machine.",
      image: "https://upload.wikimedia.org/wikipedia/commons/7/77/Grateful_Dead%27s_Wall_of_sound_schematic.jpg",
      credit: "Schematic: Ron Wickersham, CC BY-SA 4.0, via Wikimedia Commons",
    },
    {
      kind: "scene",
      title: "The Lot",
      year: "1971–forever",
      story:
        "Outside every show: Shakedown Street, a mobile city of painted buses, grilled cheese vendors, tapers, and seekers — the original fan economy, running on gift logic decades before the internet had a name for it. Thousands of people toured with the band for years. The Lot is the proof that the product was never the music. It was belonging.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Deadhead_Volkswagen_bus.jpg/1280px-Deadhead_Volkswagen_bus.jpg",
      credit: "Photo: chumlee10, CC BY-SA 2.0, via Wikimedia Commons",
      source: { label: "r/gratefuldead — lot stories", url: "https://www.reddit.com/r/gratefuldead/search/?q=shakedown+street+lot&restrict_sr=1&sort=top" },
    },
    {
      kind: "controversy",
      title: "Touch of Grey and the 'sellout' summer",
      year: "1987",
      story:
        "Twenty-two years in, the Dead accidentally scored a top-ten hit and an MTV video. A million new fans ('Touchheads') flooded the scene, tickets became impossible, and the old guard debated whether the family had been destroyed by success. The controversy that every underground faces — what happens when the world finds your world — the Dead lived first.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Jerry_Garcia_at_Red_Rocks_taken_1987-08-11.jpg/1280px-Jerry_Garcia_at_Red_Rocks_taken_1987-08-11.jpg",
      credit: "Photo: CC BY-SA 3.0, via Wikimedia Commons — Jerry Garcia, Red Rocks, Aug 1987",
      source: { label: "Watch: Touch of Grey", url: "https://www.youtube.com/watch?v=mzvk0fWtCs0" },
    },
    {
      kind: "era",
      title: "Fare Thee Well — the world outlives the band",
      year: "2015",
      story:
        "Twenty years after Jerry's death, 70,000 people a night filled Soldier Field for the 50th-anniversary farewell — many of them born after 1995. Then Dead & Company kept it going for another decade anyway, ending inside the Las Vegas Sphere. Worlds this strong don't end; they change hosts.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Fare_Thee_Well%2C_7-3-15_-_Deadheads.jpg/1280px-Fare_Thee_Well%2C_7-3-15_-_Deadheads.jpg",
      credit: "Photo: naleck, CC BY 2.0, via Wikimedia Commons",
    },
  ],
  jungle: [
    {
      kind: "era",
      title: "The letter J — anonymity as invitation",
      year: "2013",
      story:
        "Two childhood friends from Shepherd's Bush released their first singles behind a single letter and let dancers front every video. Where Daft Punk hid behind chrome, Jungle hid behind plurality — 'the collective' — until the fiction recruited its way into being real: the live band is seven strong.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Jungle-band-by-moncboy.jpg/1280px-Jungle-band-by-moncboy.jpg",
      credit: "Photo: Moncboy, CC BY 4.0, via Wikimedia Commons",
    },
    {
      kind: "keystone",
      title: "Back On 74 — the tableau that ate the internet",
      year: "2023",
      story:
        "One room, one take, roller-lit choreography — and suddenly every dance crew from Manila to Lagos was recreating it. The video won the UK Music Video Award and the song became their biggest ever. The keystone insight: Jungle's real instrument is a camera pointed at bodies moving together.",
      image: "https://i.ytimg.com/vi/q3lX2p_Uy9I/hqdefault.jpg",
      credit: "Still: Jungle — Back On 74 (official video), via YouTube",
      source: { label: "Watch: Back On 74", url: "https://www.youtube.com/watch?v=q3lX2p_Uy9I" },
    },
    {
      kind: "scene",
      title: "The seven-piece live machine",
      year: "2018–now",
      story:
        "On record they're two producers; on stage they're a soul revue — dual drummers, keys, a wall of falsetto. The live show is where the 'collective' fiction becomes literal, and where the crowd becomes the eighth member. Festival sets (Glastonbury 2024 especially) are the entry drug.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/JUNGLE_BOULDER_THEATER_09.30.18_%2844536096904%29.jpg/1280px-JUNGLE_BOULDER_THEATER_09.30.18_%2844536096904%29.jpg",
      credit: "Photo: Julio Enriquez, CC BY 2.0, via Wikimedia Commons",
      source: { label: "Watch: Glastonbury 2024", url: "https://www.youtube.com/results?search_query=jungle+glastonbury+2024+full+set" },
    },
    {
      kind: "artifact",
      title: "Lowlands, caught on tape",
      year: "2019",
      story:
        "A festival broadcast frame from the For Ever tour — the warm machine at work. Jungle's records are programmed tight as clockwork, but everything reads human: handclaps, room noise, choirs of themselves. Precision in service of sweat.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Jungle_-_Happy_Man_-_live_at_Lowlands_2019.png/1280px-Jungle_-_Happy_Man_-_live_at_Lowlands_2019.png",
      credit: "Still: 3voor12, CC BY 3.0, via Wikimedia Commons",
    },
  ],
  yeat: [
    {
      kind: "keystone",
      title: "The bell",
      year: "2021",
      story:
        "A literal bell, buried in the mix of his breakout songs, became a sonic watermark so recognizable that producers now sell 'Yeat bell' packs. One instrument became a flag, a meme, and a genre signifier. When the crowd hears the bell, they know whose world they're in.",
      image: "https://i.ytimg.com/vi/qucZbA1oAL4/hqdefault.jpg",
      credit: "Still via YouTube",
      source: { label: "The bell, explained — r/Yeat", url: "https://www.reddit.com/r/Yeat/search/?q=bell&restrict_sr=1&sort=top" },
    },
    {
      kind: "artifact",
      title: "Big Tonka — Uzi and Yeat",
      year: "2022",
      story:
        "The Lil Uzi Vert co-sign put twizzy in the mainstream bloodstream — 'Big tonka' collabs, shared stages, and a lineage made visible: internet-native rap mythology passing from one generation's alien to the next.",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Uzi_And_Yeat.jpg/1280px-Uzi_And_Yeat.jpg",
      credit: "Photo: 16.Osc, CC BY-SA 4.0, via Wikimedia Commons",
    },
    {
      kind: "controversy",
      title: "The leak economy",
      year: "2021–now",
      story:
        "Thousands of unreleased Yeat songs circulate in Discord vaults and leak markets, with prices tracked like commodities and wikis documenting versions of songs that officially don't exist. Is it theft, or the most devoted archive in modern music? The fanbase co-authors the world — and Yeat has never once explained himself about it.",
      image: "https://upload.wikimedia.org/wikipedia/commons/a/ae/Yeat_sig.png",
      credit: "Yeat's signature, public domain, via Wikimedia Commons",
      source: { label: "Unreleased tracker threads", url: "https://www.reddit.com/r/Yeat/search/?q=unreleased&restrict_sr=1&sort=top" },
    },
    {
      kind: "era",
      title: "2093 — a transmission from the future",
      year: "2024",
      story:
        "A concept album staged as a message from seventy years ahead: alien arcs, corporate dystopia, drones delivering the vinyl to buyers. Whether you read it as lore or larp, it debuted at #2 and proved the mythology could scale. The umlauts were a border; 2093 was a whole country.",
      image: "https://i.ytimg.com/vi/qucZbA1oAL4/mqdefault.jpg",
      credit: "Still via YouTube",
      source: { label: "2093 rollout, archived", url: "https://www.reddit.com/r/Yeat/search/?q=2093&restrict_sr=1&sort=top" },
    },
  ],
};

export const getArtifacts = (slug: string): Artifact[] => ARTIFACTS[slug] ?? [];
