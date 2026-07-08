import "server-only";

/**
 * Live community pulse via subreddit RSS (no API key; Reddit's JSON API is
 * OAuth-gated but RSS is open). Fetched server-side, cached 15 min.
 * Any failure → null, and the UI falls back to curated community links.
 */

export interface PulsePost {
  title: string;
  url: string;
  author: string | null;
  publishedAt: string | null;
}

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 onda-space/0.1";

function decode(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
}

export async function getPulse(
  subreddit: string,
  limit = 6
): Promise<PulsePost[] | null> {
  try {
    const res = await fetch(`https://www.reddit.com/r/${subreddit}/hot/.rss`, {
      headers: { "User-Agent": UA },
      next: { revalidate: 900 },
    });
    if (!res.ok) return null;
    const xml = await res.text();

    const entries = xml.split("<entry>").slice(1);
    const posts: PulsePost[] = [];
    for (const entry of entries) {
      const title = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1];
      const link = entry.match(/<link href="([^"]+)"/)?.[1];
      const author = entry.match(/<name>([\s\S]*?)<\/name>/)?.[1] ?? null;
      const published =
        entry.match(/<published>([\s\S]*?)<\/published>/)?.[1] ??
        entry.match(/<updated>([\s\S]*?)<\/updated>/)?.[1] ??
        null;
      if (!title || !link) continue;
      posts.push({
        title: decode(title),
        url: link,
        author: author ? decode(author).replace(/^\/u\//, "u/") : null,
        publishedAt: published,
      });
      if (posts.length >= limit) break;
    }
    return posts.length ? posts : null;
  } catch {
    return null;
  }
}

export function timeAgo(iso: string | null): string {
  if (!iso) return "";
  const ms = Date.now() - new Date(iso).getTime();
  const h = Math.floor(ms / 3_600_000);
  if (h < 1) return `${Math.max(1, Math.floor(ms / 60_000))}m ago`;
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}
