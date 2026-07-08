/* eslint-disable @next/next/no-img-element */
import type { World } from "@/lib/worlds";
import { getHub, type HubVideo } from "@/lib/hub";
import { getPulse, timeAgo } from "@/lib/pulse";
import { FollowButton } from "./FollowButton";

const KIND_LABEL = { video: "Video", live: "Live", doc: "Lore" } as const;

function videoHref(v: HubVideo) {
  return v.id
    ? `https://www.youtube.com/watch?v=${v.id}`
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(v.search ?? v.title)}`;
}

function SectionHead({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] tracking-[0.22em] uppercase text-ink-faint mb-4 pb-3 border-b border-white/[0.08]">
      {children}
    </p>
  );
}

/**
 * The one-stop shop below a world's essay: watch the essential footage,
 * feel the community pulse, find the merch, follow for alerts.
 */
export async function WorldHub({ world }: { world: World }) {
  const hub = getHub(world.slug);
  if (!hub) return null;

  const pulse = hub.subreddit ? await getPulse(hub.subreddit) : null;

  return (
    <div className="max-w-3xl mx-auto">
      {/* ─── Watch ─── */}
      <section className="py-8">
        <SectionHead>Watch · the essential footage</SectionHead>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {hub.videos.map((v) => (
            <a
              key={v.title}
              href={videoHref(v)}
              target="_blank"
              rel="noreferrer"
              className="pressable glass rounded-xl overflow-hidden group block"
            >
              {v.id ? (
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    loading="lazy"
                    draggable={false}
                  />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="size-11 rounded-full bg-black/55 backdrop-blur flex items-center justify-center text-[13px] pl-0.5">
                      ▶
                    </span>
                  </span>
                  <span className="absolute top-2 left-2 chip !bg-black/55 !text-[10px]">
                    {KIND_LABEL[v.kind]}
                  </span>
                </div>
              ) : (
                <div
                  className="relative aspect-video flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${world.accent}30, ${world.accentB}18)`,
                  }}
                >
                  <span className="size-11 rounded-full bg-black/45 flex items-center justify-center text-[13px] pl-0.5">
                    ▶
                  </span>
                  <span className="absolute top-2 left-2 chip !bg-black/55 !text-[10px]">
                    {KIND_LABEL[v.kind]} · search
                  </span>
                </div>
              )}
              <div className="p-3.5">
                <p className="text-[13.5px] font-medium leading-snug">{v.title}</p>
                <p className="text-[12px] text-ink-dim font-light mt-1 leading-relaxed">
                  {v.note}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ─── Pulse ─── */}
      <section className="py-8">
        <SectionHead>
          Pulse · what the world is talking about
          {hub.subreddit ? ` — live from r/${hub.subreddit}` : ""}
        </SectionHead>
        {pulse ? (
          <div className="flex flex-col gap-1.5">
            {pulse.map((p) => (
              <a
                key={p.url}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="pressable glass rounded-xl px-4 py-3 flex items-center gap-3.5 group"
              >
                <span
                  className="size-2 rounded-full shrink-0 animate-pulse"
                  style={{ background: world.accent }}
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[13.5px] leading-snug truncate group-hover:text-ink">
                    {p.title}
                  </span>
                  <span className="block text-[11px] text-ink-faint mt-0.5">
                    {p.author ?? ""} {p.publishedAt ? `· ${timeAgo(p.publishedAt)}` : ""}
                  </span>
                </span>
                <span className="text-[11px] text-ink-faint shrink-0">↗</span>
              </a>
            ))}
          </div>
        ) : (
          <p className="text-[13px] text-ink-dim font-light mb-3">
            Live feed unavailable right now — go straight to the source:
          </p>
        )}
        <div className="flex flex-wrap gap-2 mt-4">
          {hub.communityLinks.map((l) => (
            <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="chip pressable">
              {l.label} ↗
            </a>
          ))}
        </div>
      </section>

      {/* ─── Merch ─── */}
      <section className="py-8">
        <SectionHead>Merch · wear the world</SectionHead>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="glass rounded-xl p-5">
            <p className="text-[11px] tracking-[0.14em] uppercase text-ink-faint mb-3">New / official</p>
            <div className="flex flex-col gap-2">
              {hub.merchOfficial.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noreferrer"
                  className="text-[13.5px] text-ink-dim hover:text-ink transition-colors">
                  {l.label} ↗
                </a>
              ))}
            </div>
          </div>
          <div className="glass rounded-xl p-5">
            <p className="text-[11px] tracking-[0.14em] uppercase text-ink-faint mb-3">Vintage / archive</p>
            <div className="flex flex-col gap-2">
              {hub.merchVintage.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noreferrer"
                  className="text-[13.5px] text-ink-dim hover:text-ink transition-colors">
                  {l.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Follow / alerts ─── */}
      <section className="py-8">
        <SectionHead>Follow · never miss the world moving</SectionHead>
        <div
          className="glass rounded-2xl p-6 relative overflow-hidden"
        >
          <div
            className="absolute inset-0 opacity-[0.1] pointer-events-none"
            style={{
              background: `radial-gradient(100% 100% at 0% 0%, ${world.accent}, transparent 55%), radial-gradient(100% 100% at 100% 100%, ${world.accentB}, transparent 55%)`,
            }}
          />
          <div className="relative">
            <p className="text-[14px] font-light text-ink-dim leading-relaxed max-w-md mb-4">
              Tour dates near you, presale codes, drops, and world updates —
              alerts arrive with accounts. For now, follow here and plug into
              the sources directly:
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <FollowButton slug={world.slug} artist={world.artist} />
              {hub.follow.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="chip pressable">
                  {l.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
