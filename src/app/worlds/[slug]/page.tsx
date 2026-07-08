import Link from "next/link";
import { notFound } from "next/navigation";
import { WORLDS, getWorld } from "@/lib/worlds";
import { ESSAYS } from "@/lib/essays";
import { tracksForWorld } from "@/lib/tracks";
import { CueSection } from "@/components/player/CueSection";
import { TrackRow } from "@/components/player/TrackRow";
import { WorldAtmosphere } from "@/components/atmosphere/WorldAtmosphere";
import { AtmosphereControls } from "@/components/atmosphere/AtmosphereControls";
import { WorldHub } from "@/components/hub/WorldHub";
import { LoreBoard } from "@/components/hub/LoreBoard";
import { WorldNotes } from "@/components/notes/WorldNotes";
import { ResonanceButton } from "@/components/resonance/ResonanceButton";

export function generateStaticParams() {
  return WORLDS.map((w) => ({ slug: w.slug }));
}

export default async function WorldPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const world = getWorld(slug);
  if (!world) notFound();

  const sections = ESSAYS[slug] ?? [];
  const tracks = tracksForWorld(slug);
  const others = WORLDS.filter((w) => w.slug !== slug);

  return (
    <article className="px-6">
      <WorldAtmosphere slug={slug} />
      {/* World hero */}
      <header className="max-w-3xl mx-auto pt-14 pb-10 relative">
        <div
          className="absolute -inset-x-20 -top-12 h-72 opacity-[0.16] blur-3xl pointer-events-none"
          style={{
            background: `radial-gradient(60% 90% at 30% 20%, ${world.accent}, transparent 70%), radial-gradient(50% 80% at 80% 50%, ${world.accentB}, transparent 70%)`,
          }}
        />
        <div className="relative">
          <p className="text-[10px] tracking-[0.22em] uppercase text-ink-faint mb-4">
            World · {world.scene}
          </p>
          <h1 className="font-serif text-[clamp(34px,5.5vw,52px)] leading-[1.08] tracking-tight">
            {world.artist}
          </h1>
          <p className="font-serif italic text-[22px] text-ink-dim mt-2 leading-snug">
            {world.title}
          </p>
          <div
            className="h-[3px] rounded-full mt-8 max-w-xs"
            style={{
              background: `linear-gradient(90deg, ${world.accent}, ${world.accentB})`,
              opacity: 0.8,
            }}
          />
          <AtmosphereControls slug={slug} />
          <div className="mt-4">
            <ResonanceButton targetType="world" targetId={slug} accent={world.accent} />
          </div>
        </div>
      </header>

      {/* Essay with lore soundtrack */}
      <div className="prose-onda pb-4">
        <p className="pullquote">{world.essayLede}</p>
        <p className="text-[12px] tracking-[0.14em] uppercase" style={{ color: "var(--ink-faint)" }}>
          ◉ This essay has a soundtrack — press play on any track and keep the
          lore-soundtrack toggle on. The music follows your reading.
        </p>
        {sections.map((s) => (
          <CueSection key={s.heading} cueTrackId={s.cueTrackId}>
            <p className="eyebrow" style={{ marginTop: "2.5rem" }}>
              {world.artist}
            </p>
            <h2>{s.heading}</h2>
            {s.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </CueSection>
        ))}
      </div>

      {/* Key tracks — instant play */}
      <section className="max-w-3xl mx-auto py-8">
        <p className="text-[10px] tracking-[0.22em] uppercase text-ink-faint mb-4 pb-3 border-b border-white/[0.08]">
          Key tracks · tap to play instantly
        </p>
        <div className="flex flex-col gap-1.5">
          {tracks.map((t, i) => (
            <TrackRow
              key={t.id ?? t.title}
              track={t}
              queue={tracks}
              index={i}
              accent={world.accent}
              accentB={world.accentB}
            />
          ))}
        </div>
      </section>

      {/* The Lore Board: interactable artifacts of the world */}
      <LoreBoard slug={slug} accent={world.accent} />

      {/* Community notes */}
      <WorldNotes slug={slug} accent={world.accent} />

      {/* The hub: watch · pulse · merch · follow */}
      <WorldHub world={world} />

      {/* Adjacent worlds */}
      <section className="max-w-3xl mx-auto py-8 pb-16">
        <p className="text-[10px] tracking-[0.22em] uppercase text-ink-faint mb-4">
          Adjacent worlds
        </p>
        <div className="flex flex-wrap gap-2">
          {others.map((w) => (
            <Link key={w.slug} href={`/worlds/${w.slug}`} className="chip pressable">
              <span
                className="size-2 rounded-full inline-block"
                style={{ background: w.accent }}
              />
              {w.artist}
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
