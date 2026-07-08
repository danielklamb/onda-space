import Link from "next/link";
import { notFound } from "next/navigation";
import { FREQUENCIES, getFrequency, frequencyTracks } from "@/lib/frequencies";
import { TrackRow } from "@/components/player/TrackRow";

export function generateStaticParams() {
  return FREQUENCIES.map((f) => ({ slug: f.slug }));
}

export default async function FrequencyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const freq = getFrequency(slug);
  if (!freq) notFound();

  const tracks = frequencyTracks(freq);
  const others = FREQUENCIES.filter((f) => f.slug !== slug);

  return (
    <article className="px-6">
      <header className="max-w-3xl mx-auto pt-14 pb-8 relative">
        <div
          className="absolute -inset-x-20 -top-12 h-64 opacity-[0.15] blur-3xl pointer-events-none"
          style={{
            background: `radial-gradient(60% 90% at 30% 20%, ${freq.hue}, transparent 70%), radial-gradient(50% 80% at 80% 50%, ${freq.hueB}, transparent 70%)`,
          }}
        />
        <div className="relative">
          <p className="text-[10px] tracking-[0.22em] uppercase text-ink-faint mb-4">
            Frequency · an identity, not a genre
          </p>
          <h1 className="font-serif text-[clamp(32px,5vw,46px)] leading-[1.1] tracking-tight">
            {freq.name}
          </h1>
          <p className="text-[15px] font-light text-ink-dim mt-4 leading-relaxed max-w-xl">
            {freq.description}
          </p>
          <div
            className="h-[3px] rounded-full mt-7 max-w-xs"
            style={{
              background: `linear-gradient(90deg, ${freq.hue}, ${freq.hueB})`,
              opacity: 0.8,
            }}
          />
        </div>
      </header>

      <section className="max-w-3xl mx-auto py-6">
        <p className="text-[10px] tracking-[0.22em] uppercase text-ink-faint mb-4 pb-3 border-b border-white/[0.08]">
          The signal · tap to tune in
        </p>
        <div className="flex flex-col gap-1.5">
          {tracks.map((t, i) => (
            <TrackRow
              key={t.id}
              track={t}
              queue={tracks}
              index={i}
              accent={freq.hue}
              accentB={freq.hueB}
            />
          ))}
        </div>
      </section>

      <section className="max-w-3xl mx-auto py-8 pb-16">
        <p className="text-[10px] tracking-[0.22em] uppercase text-ink-faint mb-4">
          Other frequencies
        </p>
        <div className="flex flex-wrap gap-2">
          {others.map((f) => (
            <Link key={f.slug} href={`/frequencies/${f.slug}`} className="chip pressable">
              <span className="size-2 rounded-full inline-block" style={{ background: f.hue }} />
              {f.name}
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
