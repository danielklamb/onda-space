import Link from "next/link";
import { WORLDS } from "@/lib/worlds";
import { FREQUENCIES } from "@/lib/frequencies";
import { DeskActions } from "@/components/desk/DeskActions";

export default function Desk() {
  return (
    <div className="max-w-5xl mx-auto px-6">
      {/* Hero */}
      <section className="pt-16 pb-10">
        <p className="text-[11px] tracking-[0.2em] uppercase text-ink-faint mb-5">
          Onda Space · A cultural universe
        </p>
        <h1 className="font-serif text-[clamp(36px,6vw,58px)] leading-[1.06] tracking-tight max-w-3xl">
          Music is not something people <em className="italic">listen to.</em>
          <br />
          It is something people <em className="italic">become.</em>
        </h1>
        <p className="text-ink-dim text-[15px] font-light mt-5 max-w-xl leading-relaxed">
          Most platforms distribute sound. We distribute meaning — worlds, lore,
          and the context that makes music feel essential again.
        </p>
        <div className="spectrum-bar mt-9 max-w-md" />
        <DeskActions />
      </section>

      {/* World portals */}
      <section className="pb-20">
        <p className="text-[10px] tracking-[0.22em] uppercase text-ink-faint mb-4 pb-3 border-b border-white/[0.08]">
          Four worlds · Launch collection
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {WORLDS.map((w) => (
            <Link
              key={w.slug}
              href={`/worlds/${w.slug}`}
              className="pressable glass rounded-2xl p-6 group relative overflow-hidden block"
            >
              <div
                className="absolute inset-0 opacity-[0.14] group-hover:opacity-25 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(120% 100% at 20% 0%, ${w.accent}, transparent 60%), radial-gradient(120% 100% at 90% 100%, ${w.accentB}, transparent 60%)`,
                }}
              />
              <div className="relative">
                <p className="text-[10px] tracking-[0.18em] uppercase text-ink-faint mb-3">
                  {w.scene}
                </p>
                <h2 className="font-serif text-[24px] leading-tight mb-1.5">{w.artist}</h2>
                <p className="font-serif italic text-[15px] text-ink-dim leading-snug mb-4">
                  {w.title}
                </p>
                <p className="text-[13px] text-ink-dim font-light leading-relaxed line-clamp-2">
                  {w.tagline}
                </p>
                <span
                  className="inline-block mt-5 text-[12px] tracking-wide"
                  style={{ color: w.accent }}
                >
                  Enter world →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Frequencies */}
      <section className="pb-20">
        <p className="text-[10px] tracking-[0.22em] uppercase text-ink-faint mb-4 pb-3 border-b border-white/[0.08]">
          Frequencies · identities, not genres
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {FREQUENCIES.map((f) => (
            <Link
              key={f.slug}
              href={`/frequencies/${f.slug}`}
              className="pressable glass rounded-2xl p-6 group relative overflow-hidden block"
            >
              <div
                className="absolute inset-0 opacity-[0.1] group-hover:opacity-20 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(120% 100% at 15% 0%, ${f.hue}, transparent 55%), radial-gradient(120% 100% at 95% 100%, ${f.hueB}, transparent 55%)`,
                }}
              />
              <div className="relative">
                <p className="text-[10px] tracking-[0.18em] uppercase text-ink-faint mb-3">
                  ◉ Frequency
                </p>
                <h2 className="font-serif italic text-[21px] leading-tight mb-3">
                  {f.name}
                </h2>
                <p className="text-[13px] text-ink-dim font-light leading-relaxed line-clamp-2">
                  {f.description}
                </p>
                <span className="inline-block mt-4 text-[12px]" style={{ color: f.hue }}>
                  Tune in →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
