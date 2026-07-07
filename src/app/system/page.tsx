import { WORLDS } from "@/lib/worlds";

const SPECTRUM = [
  ["Violet", "--sp-violet"],
  ["Mint", "--sp-mint"],
  ["Amber", "--sp-amber"],
  ["Rose", "--sp-rose"],
  ["Blue", "--sp-blue"],
  ["Ember", "--sp-ember"],
] as const;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="py-8">
      <p className="text-[10px] tracking-[0.22em] uppercase text-ink-faint mb-5 pb-3 border-b border-white/[0.08]">
        {title}
      </p>
      {children}
    </section>
  );
}

export default function SystemPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 pt-14 pb-20">
      <p className="text-[11px] tracking-[0.2em] uppercase text-ink-faint mb-4">
        Onda System · Design foundation
      </p>
      <h1 className="font-serif text-[40px] leading-tight mb-2">
        The pressable playground
      </h1>
      <p className="text-ink-dim font-light text-[15px]">
        Every control in the ecosystem, in one place. If it doesn&apos;t feel
        good to press here, it doesn&apos;t ship.
      </p>

      <Section title="Spectrum">
        <div className="flex gap-2 flex-wrap">
          {SPECTRUM.map(([name, v]) => (
            <div key={name} className="glass rounded-xl p-3 w-24 text-center">
              <div
                className="h-10 rounded-lg mb-2"
                style={{ background: `var(${v})` }}
              />
              <p className="text-[11px] text-ink-dim">{name}</p>
            </div>
          ))}
        </div>
        <div className="spectrum-bar mt-5" />
      </Section>

      <Section title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <button className="pressable btn-primary">♪ Play the wave</button>
          <button className="pressable btn-ghost">Enter world</button>
          <button className="pressable chip">♥ 128 resonates</button>
          <button className="pressable chip">late-night thinkers</button>
        </div>
      </Section>

      <Section title="Typography">
        <p className="font-serif text-[34px] leading-tight mb-1">
          DM Serif Display — <em className="italic">the editorial voice</em>
        </p>
        <p className="text-[15px] font-light text-ink-dim leading-relaxed max-w-lg">
          DM Sans 300 carries body copy: quiet, warm, readable. Interface labels
          use 400–500 with generous letter-spacing on small caps.
        </p>
      </Section>

      <Section title="World accents">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {WORLDS.map((w) => (
            <div key={w.slug} className="glass rounded-xl p-4">
              <div
                className="h-2 rounded-full mb-3"
                style={{
                  background: `linear-gradient(90deg, ${w.accent}, ${w.accentB})`,
                }}
              />
              <p className="text-[13px] font-medium">{w.artist}</p>
              <p className="text-[11px] text-ink-faint">{w.slug}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Materials">
        <div className="grid grid-cols-2 gap-3">
          <div className="glass rounded-2xl p-5">
            <p className="text-[13px] font-medium mb-1">Glass</p>
            <p className="text-[12px] text-ink-dim font-light">
              Panels, cards, dock, menu bar
            </p>
          </div>
          <div className="glass-heavy rounded-2xl p-5">
            <p className="text-[13px] font-medium mb-1">Heavy glass</p>
            <p className="text-[12px] text-ink-dim font-light">
              Micro-windows and overlays
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
