"use client";

/**
 * Per-world environmental backdrops. Fixed behind the page content,
 * strong at the top (the "sky") and fading out as you scroll into reading.
 * Pure CSS/SVG animation — no assets, no canvas, respects reduced motion.
 */

const wrap =
  "fixed inset-0 -z-[1] pointer-events-none overflow-hidden atmosphere-mask";

function DaftPunkEnv() {
  return (
    <div className={wrap} aria-hidden>
      {/* perspective grid floor */}
      <div className="dp-grid" />
      {/* the pyramid */}
      <svg
        className="absolute left-1/2 top-[8%] -translate-x-1/2 dp-pyramid"
        width="340"
        height="240"
        viewBox="0 0 340 240"
        fill="none"
      >
        <path d="M170 20 L320 220 L20 220 Z" stroke="#a49df0" strokeWidth="2.5" opacity="0.95" />
        <path d="M170 20 L170 220" stroke="#6fb3f0" strokeWidth="1.25" opacity="0.7" />
        <path d="M170 20 L245 220 M170 20 L95 220" stroke="#a49df0" strokeWidth="1" opacity="0.55" />
        <path d="M170 26 L314 218 L26 218 Z" stroke="#f2f0ec" strokeWidth="0.75" opacity="0.4" />
      </svg>
      {/* sweeping show beams */}
      <div className="dp-beam" style={{ left: "18%", animationDelay: "0s" }} />
      <div className="dp-beam" style={{ left: "50%", animationDelay: "-2.6s" }} />
      <div className="dp-beam" style={{ left: "80%", animationDelay: "-5.1s" }} />
      {/* strobe pulse */}
      <div className="dp-strobe" />
    </div>
  );
}

function GratefulDeadEnv() {
  return (
    <div className={wrap} aria-hidden>
      {/* rotating tie-dye spiral */}
      <div className="gd-spiral" />
      <div className="gd-spiral gd-spiral-b" />
      {/* melting blobs */}
      <div className="gd-blob" style={{ left: "12%", top: "18%", background: "radial-gradient(circle, #ef9f2755, transparent 70%)" }} />
      <div className="gd-blob" style={{ right: "10%", top: "30%", background: "radial-gradient(circle, #d4537e44, transparent 70%)", animationDelay: "-7s" }} />
      <div className="gd-blob" style={{ left: "35%", top: "6%", background: "radial-gradient(circle, #5dcaa544, transparent 70%)", animationDelay: "-13s" }} />
      {/* spinners: dancers turning circles in the lot */}
      <div className="gd-orbit" style={{ left: "22%", top: "36%" }}>
        <span style={{ background: "#ef9f27" }} />
      </div>
      <div className="gd-orbit" style={{ left: "68%", top: "22%", animationDuration: "9s" }}>
        <span style={{ background: "#d4537e" }} />
      </div>
      <div className="gd-orbit" style={{ left: "48%", top: "44%", animationDuration: "13s" }}>
        <span style={{ background: "#5dcaa5" }} />
      </div>
    </div>
  );
}

function JungleEnv() {
  return (
    <div className={wrap} aria-hidden>
      {/* dusk room glow */}
      <div
        className="absolute inset-x-0 top-0 h-[55vh]"
        style={{
          background:
            "radial-gradient(80% 70% at 50% 0%, #d85a3026, transparent 70%), radial-gradient(50% 50% at 30% 20%, #ef9f2718, transparent 70%)",
        }}
      />
      {/* the sun disc */}
      <div className="jg-sun" />
      {/* a crowd moving in sync — bodies as swaying forms */}
      <div className="jg-crowd">
        {Array.from({ length: 14 }).map((_, i) => (
          <div
            key={i}
            className="jg-dancer"
            style={{
              height: `${34 + ((i * 13) % 30)}px`,
              animationDelay: `${(i % 7) * -0.35}s`,
              animationDuration: `${1.6 + (i % 3) * 0.25}s`,
              opacity: 0.5 + ((i * 7) % 4) * 0.1,
            }}
          />
        ))}
      </div>
    </div>
  );
}

function YeatEnv() {
  return (
    <div className={wrap} aria-hidden>
      {/* neon horizon grid */}
      <div className="yt-grid" />
      {/* glitch streaks */}
      <div className="yt-streak" style={{ top: "18%", animationDelay: "0s" }} />
      <div className="yt-streak" style={{ top: "34%", animationDelay: "-1.4s" }} />
      <div className="yt-streak" style={{ top: "52%", animationDelay: "-2.9s" }} />
      {/* the bell */}
      <svg
        className="absolute right-[12%] top-[10%] yt-bell"
        width="72"
        height="80"
        viewBox="0 0 72 80"
        fill="none"
      >
        <path
          d="M36 8 C22 8 16 20 16 34 C16 48 10 54 8 58 L64 58 C62 54 56 48 56 34 C56 20 50 8 36 8 Z"
          stroke="#e87ba1"
          strokeWidth="2.25"
          opacity="0.9"
        />
        <circle cx="36" cy="66" r="5" stroke="#a49df0" strokeWidth="2" opacity="0.85" />
      </svg>
      {/* drifting ë glyphs */}
      {["12%", "30%", "55%", "74%", "88%"].map((left, i) => (
        <span
          key={left}
          className="yt-glyph font-serif italic"
          style={{ left, animationDelay: `${i * -3.2}s`, fontSize: `${14 + i * 3}px` }}
        >
          ë
        </span>
      ))}
    </div>
  );
}

const ENVS: Record<string, () => React.ReactNode> = {
  "daft-punk": DaftPunkEnv,
  "grateful-dead": GratefulDeadEnv,
  jungle: JungleEnv,
  yeat: YeatEnv,
};

export function WorldAtmosphere({ slug }: { slug: string }) {
  const Env = ENVS[slug];
  return Env ? <Env /> : null;
}
