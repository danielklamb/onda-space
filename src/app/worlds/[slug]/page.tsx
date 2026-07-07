import Link from "next/link";
import { notFound } from "next/navigation";
import { WORLDS, getWorld } from "@/lib/worlds";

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

  const others = WORLDS.filter((w) => w.slug !== slug);

  return (
    <article className="px-6">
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
        </div>
      </header>

      {/* Essay lede (Phase 1 replaces with full MDX essay + CueTrack) */}
      <div className="prose-onda pb-4">
        <p className="pullquote">{world.essayLede}</p>
        <p style={{ color: "var(--ink-faint)" }}>
          The full {world.artist} world essay arrives in Phase 1 — mythology,
          scene timeline, aesthetic gallery, and the lore soundtrack that plays
          as you read.
        </p>
      </div>

      {/* Key tracks */}
      <section className="max-w-3xl mx-auto py-8">
        <p className="text-[10px] tracking-[0.22em] uppercase text-ink-faint mb-4 pb-3 border-b border-white/[0.08]">
          Key tracks · instant play coming in Phase 1
        </p>
        <div className="flex flex-col gap-1.5">
          {world.keyTracks.map((t, i) => (
            <div
              key={t.title}
              className="pressable glass rounded-xl px-4 py-3 flex items-center gap-4 group"
            >
              <span className="text-[11px] text-ink-faint tabular-nums w-4">{i + 1}</span>
              <div
                className="size-9 rounded-md shrink-0 hairline flex items-center justify-center text-[11px] opacity-80 group-hover:opacity-100 transition-opacity"
                style={{
                  background: `linear-gradient(135deg, ${world.accent}55, ${world.accentB}33)`,
                }}
              >
                ▶
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-medium truncate">{t.title}</p>
                <p className="text-[12px] text-ink-dim truncate">{t.album}</p>
              </div>
              <span className="chip">♥</span>
            </div>
          ))}
        </div>
      </section>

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
