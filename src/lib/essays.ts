export interface EssaySection {
  heading: string;
  paragraphs: string[];
  /** track id from src/data/tracks.json — cues while this section is read */
  cueTrackId?: string;
}

export const ESSAYS: Record<string, EssaySection[]> = {
  "daft-punk": [
    {
      heading: "A daft punky thrash",
      cueTrackId: "daft-punk-dafunk",
      paragraphs: [
        "The name came from an insult. In 1993, a reviewer dismissed Thomas Bangalter and Guy-Manuel de Homem-Christo's first band as 'a daft punky thrash.' Most people bury their bad press. They renamed themselves after it — the first sign that these two understood something everyone else would take decades to learn: the story you tell about yourself is part of the instrument.",
        "Homework arrived in 1997 out of a Paris scene that barely existed yet. 'Da Funk' was a growling, wrong-sounding loop that shouldn't have worked, and it made French house a global export. But the more famous they got, the less of themselves they showed.",
      ],
    },
    {
      heading: "The helmets",
      cueTrackId: "daft-punk-digitallove",
      paragraphs: [
        "The mythology says the machines took over on September 9, 1999, when a sampler exploded in their studio and the two producers woke up as robots. It's a joke, obviously. It's also the most disciplined act of world-building in electronic music history: from Discovery onward, Daft Punk did not have faces. They had chrome.",
        "Anonymity was not a gimmick — it was an argument. If you never see the humans, the music has to carry all the feeling. And Discovery is nothing but feeling: 'Digital Love' is a robot dreaming about a crush it can't have, filtered disco built from a forgotten George Duke sample. Every kid who fell for it entered a world where machines were somehow more sincere than people.",
      ],
    },
    {
      heading: "The human turn",
      cueTrackId: "daft-punk-touch",
      paragraphs: [
        "By 2013 everyone had copied the sound, so they abandoned it. Random Access Memories was recorded with session legends, real drums, real rooms — two robots spending millions of dollars to sound human. 'Touch,' the album's centerpiece, hides Paul Williams (the songwriter behind the Muppets) inside eight minutes of longing. The lyric is the whole thesis: 'Touch — I remember touch.'",
        "A machine remembering what it felt like to be a person. That was always the story.",
      ],
    },
    {
      heading: "The disappearance",
      cueTrackId: "daft-punk-somethingaboutus",
      paragraphs: [
        "In February 2021, a video called 'Epilogue' showed one robot walking into the desert and detonating. No press release, no farewell tour. The world they built was complete, so they closed the door on the way out.",
        "'Something About Us' plays like the secret heart of the whole catalog — quiet, intimate, almost embarrassed to be so tender. Nobody simply listened to Daft Punk. They believed in two robots who chose to disappear so the music could become the face.",
      ],
    },
  ],
  "grateful-dead": [
    {
      heading: "The world before the internet",
      cueTrackId: "grateful-dead-ripple",
      paragraphs: [
        "Every modern fandom — the Discords, the stan armies, the trading forums — is downstream of a parking lot. Outside every Grateful Dead show from the seventies onward there was a mobile city: tie-dye vendors, grilled cheese stands, tapers with microphone rigs, and thousands of people who had organized their entire lives around following a band from town to town.",
        "The Dead didn't market to these people. They built infrastructure for them: a dedicated tapers' section, a mail-order ticket office run out of a house, a newsletter. 'Ripple' is the sound of the invitation — a campfire song that asks you to walk the path yourself.",
      ],
    },
    {
      heading: "Giving the music away",
      cueTrackId: "grateful-dead-scarletbegonias",
      paragraphs: [
        "The business logic of the Dead was heresy: let everyone record the shows, let the tapes circulate free, and the music becomes a currency of friendship. A copied cassette of 'Scarlet Begonias' from Cornell '77 wasn't piracy — it was a gift, and every gift made the world bigger.",
        "No two performances were the same, which meant no tape was redundant, which meant collecting was infinite. The Dead accidentally invented the open-source model, the mixtape economy, and the livestream culture of 'you had to be there' — all at once.",
      ],
    },
    {
      heading: "The songbook as scripture",
      cueTrackId: "grateful-dead-boxofrain",
      paragraphs: [
        "Robert Hunter wrote lyrics like weathered American parables — box of rain, dire wolf, friend of the devil — words loose enough that everyone could live inside them. 'Box of Rain' was written for Phil Lesh to sing to his dying father, and fifty years later strangers still hold each other and cry to it in arenas.",
        "That's the difference between a catalog and a world: a catalog is owned, a world is inhabited.",
      ],
    },
    {
      heading: "Forever now",
      cueTrackId: "grateful-dead-morningdew",
      paragraphs: [
        "Jerry Garcia died in 1995 and the world did not close. Dead & Company sold out stadiums into the 2020s; kids born after Jerry's death trade Sphere-show clips the way their grandparents traded soundboards. Listen to 'Morning Dew' from Europe '72 — ten minutes of a band walking to the edge of collapse and refusing to fall — and you understand why.",
        "The Grateful Dead are the proof of Onda's whole thesis, decades early: the music was never the product. Belonging was.",
      ],
    },
  ],
  jungle: [
    {
      heading: "Two faces hidden in a collective",
      cueTrackId: "jungle-busyearnin",
      paragraphs: [
        "When Jungle appeared in 2013, nobody knew who they were — on purpose. Josh Lloyd-Watson and Tom McFarland, childhood friends from West London, released 'Busy Earnin'' behind a single letter: J. No faces in the videos, no interviews. Just a wall of falsetto, brass, and rhythm that sounded like a seventies soul revue transmitted from the future.",
        "Where Daft Punk hid behind chrome, Jungle hid behind plurality. The name itself was a bet: not a duo, a collective. Then the bet came true — the live band grew to seven, and the fiction became the fact.",
      ],
    },
    {
      heading: "Dance as language",
      cueTrackId: "jungle-backon74",
      paragraphs: [
        "Jungle's real signature isn't a sound; it's a camera move. One take, one room, bodies in choreographed sync — every video an argument that the truest response to music is collective motion. 'Back On 74' turned this into a phenomenon: a single roller-lit tableau so magnetic it colonized every screen on the internet, recreated by dance crews from Manila to Lagos.",
        "The choreography does what lyrics can't. It shows you what the song feels like from inside a group of people who all feel it at once — shared frequency, made visible.",
      ],
    },
    {
      heading: "The warm machine",
      cueTrackId: "jungle-keepmoving",
      paragraphs: [
        "'Keep Moving' is instruction and philosophy in three syllables. Jungle's records are machine-tight — programmed, layered, compressed — yet everything reads as human warmth: handclaps, room noise, choirs of themselves. It's the inverse of cold electronic perfectionism: precision in service of sweat.",
        "This is the modern soul revival's core move, and Jungle does it better than anyone: honor the sources (Marvin, the Brothers Johnson, disco's engine room) without embalming them.",
      ],
    },
    {
      heading: "For ever, together",
      cueTrackId: "jungle-casio",
      paragraphs: [
        "'Casio' is a love song to a cheap keyboard — tender, funny, unbothered by cool. That's the tell. Jungle's world isn't mysterious or mythological; it's communal. The invitation isn't 'decode us,' it's 'move with us.'",
        "In an era of bedroom listening and solo feeds, Jungle builds rooms — and Onda exists for exactly this kind of room.",
      ],
    },
  ],
  yeat: [
    {
      heading: "Compiled, not discovered",
      cueTrackId: "yeat-outtheway",
      paragraphs: [
        "There was no radio moment, no label rollout, no late-night debut. Yeat was assembled in public by the internet itself — TikTok edits, leak channels, Discord archivists trading unreleased files like scripture. By the time the industry noticed, the mythology was already running: a Portland kid named Noah Smith had become Yeat, and Yeat did not explain himself.",
        "'Out thë way' is the manifesto of that arrival — a wall of synth and mumbled certainty that either means nothing or means everything, depending on whether you're inside.",
      ],
    },
    {
      heading: "The umlaut and the bell",
      cueTrackId: "yeat-talk",
      paragraphs: [
        "Every world needs a language. Yeat invented his: twizzy, tonka, luh gëek — a vocabulary that means nothing outside the world and everything inside it. The umlauts aren't decoration; they're a border. If you know why the ë matters, you're a citizen.",
        "And then there's the bell. A literal bell, buried in the mix of 'Talk' and half his catalog since — a sonic watermark so recognizable that producers now describe beats as 'having a Yeat bell.' One instrument became a flag.",
      ],
    },
    {
      heading: "Rage as architecture",
      cueTrackId: "yeat-ifwebeingreal",
      paragraphs: [
        "The scene calls the sound rage: distorted 808s, video-game synths, crowd energy designed for the moment a pit opens. But 2093 revealed the longer game — a concept album from an imagined future, half sermon, half machine transmission. 'If We Being Rëal' is the quiet track on an apocalypse record: paranoia, money, and loneliness delivered like a shrug.",
        "This is world-building at internet speed: aliens, a fictional future, an invented self — updated per album like software versions.",
      ],
    },
    {
      heading: "Bigger than everything",
      cueTrackId: "yeat-biggertheneverything",
      paragraphs: [
        "The fanbase does the rest. Unreleased Yeat songs circulate in their thousands; leak-market prices are tracked like commodities; entire wiki economies exist to document versions of songs that officially do not exist. The world is co-authored — the fans maintain the lore the way tapers maintained the Dead's.",
        "'bigger thën everything' says the quiet part out loud. It was never about a song. It's about a universe that eats everything around it and keeps expanding.",
      ],
    },
  ],
};
