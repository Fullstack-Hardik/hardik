export const NEWS_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;
export const NEWS_LIMIT = 8;

export type Topic = "AI" | "Development" | "Hardware" | "Platforms" | "Technology";
export type FeedName = "Google News via RapidAPI" | "Hacker News";
export type NewsStory = {
  id: string;
  title: string;
  url: string;
  publisher: string;
  date: string;
  topic: Topic;
  feed: FeedName;
  context: string;
};
export type NewsBrief = Omit<NewsStory, "context"> & {
  lead: string;
  takeaway: string;
  kind: "Automatic brief" | "AI-assisted brief";
};
export type NewsResult = { status: "ready" | "empty" | "unavailable"; items: NewsBrief[] };

type Row = Record<string, unknown>;
export function object(value: unknown): Row | undefined {
  return value !== null && typeof value === "object" && !Array.isArray(value) ? value as Row : undefined;
}

export function plain(value: unknown, limit = 240): string {
  if (typeof value !== "string") return "";
  const text = value.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/<[^>]*>/g, " ")
    .replace(/&(?:amp|quot|apos|lt|gt|nbsp);|&#39;/g, match =>
      ({ "&amp;": "&", "&quot;": '"', "&apos;": "'", "&#39;": "'", "&lt;": "<", "&gt;": ">", "&nbsp;": " " })[match] ?? match)
    .replace(/\s+/g, " ").trim();
  return text.slice(0, limit);
}

export function safeUrl(value: unknown): string {
  if (typeof value !== "string" || value.length > 3000) return "";
  try {
    const url = new URL(value);
    if ((url.protocol !== "https:" && url.protocol !== "http:") || url.username || url.password) return "";
    const host = url.hostname.toLowerCase().replace(/\.$/, "");
    if (!host.includes(".") || /^(?:localhost|(?:\d+\.){3}\d+)$/.test(host) || /\.(?:local|localhost|internal|test)$/.test(host)) return "";
    url.hash = "";
    return url.href;
  } catch {
    return "";
  }
}

export function newsDate(value: unknown): string | undefined {
  if (typeof value !== "string" && typeof value !== "number") return;
  const numeric = typeof value === "number" || /^\d{10,13}$/.test(value);
  const raw = numeric ? Number(value) : Date.parse(value as string);
  const ms = numeric && raw < 100_000_000_000 ? raw * 1000 : raw;
  if (!Number.isFinite(ms) || ms < 1_000_000_000_000 || ms > 8_640_000_000_000_000) return;
  return new Date(ms).toISOString();
}

export function classify(title: string): Topic {
  if (/\b(ai[- ]|llms?|generative ai|chatgpt|openai|anthropic|claude|gemini|machine learning|model training|deep learning|inference|ai\b)/i.test(title)) return "AI";
  if (/\b(gpus?|cpus?|nvidia|amd|intel|arm[- ]|apple silicon|chips?|silicon|semiconductor|processors?|raspberry pi|memory|laptops?|hardware|ssd)\b/i.test(title)) return "Hardware";
  if (/\b(software|javascript|typescript|python|rust|framework|react|next\.js|developer|programming|compilers?|open.source|database|linux|web|css|api|git|github|debug|kubernetes|golang|go \d|sqlite|postgres|browser)\b/i.test(title)) return "Development";
  if (/\b(android|ios|apple|google|microsoft|cloud|phones?|play store|app store|windows|macos|meta|internet|streaming|technology|broadband|satellite|robots?)\b/i.test(title)) return "Platforms";
  return "Technology";
}

function publisherFor(url: string): string {
  return new URL(url).hostname.replace(/^www\./, "");
}

function makeStory(row: Row, feed: FeedName): NewsStory | undefined {
  const publisherValue = object(row.publisher) ?? object(row.source);
  const isHN = feed === "Hacker News";
  const title = plain(row.title ?? row.headline);
  const url = [row.url, row.link, row.newsUrl, row.news_url, row.sourceUrl, row.source_url].map(safeUrl).find(Boolean);
  const date = newsDate(row.published_at ?? row.publishedAt ?? row.pubDate ?? row.published ?? row.timestamp ?? row.time ?? row.date ?? row.published_time);
  if (!title || !url || !date) return;
  const topic = classify(title);
  if (isHN && (row.type !== "story" || row.dead || row.deleted || topic === "Technology")) return;
  const publisher = plain(publisherValue?.name ?? publisherValue?.title ?? row.publisher ?? row.source ?? row.sourceName, 80) || publisherFor(url);
  return { id: url, title, url, date, publisher, topic, feed, context: plain(row.description ?? row.summary ?? row.snippet ?? row.excerpt, 200) };
}

export function rapidStories(payload: unknown): NewsStory[] {
  const root = object(payload);
  const data = object(root?.data) ?? object(root?.result);
  const values = Array.isArray(payload) ? payload :
    [root?.items, root?.articles, root?.results, root?.news, root?.data, data?.items, data?.articles, data?.news, data?.results]
      .find(Array.isArray) ?? [];
  return (values as unknown[]).slice(0, 80).flatMap(value => {
    const row = object(value);
    const story = row && makeStory(row, "Google News via RapidAPI");
    return story ? [story] : [];
  });
}

export function hnStory(value: unknown): NewsStory | undefined {
  const row = object(value);
  return row && makeStory(row, "Hacker News");
}

export function freshStories(stories: NewsStory[], now = Date.now()): NewsStory[] {
  const seen = new Set<string>();
  // Keep provider ranking; dates are used to enforce expiry, not to reorder it.
  return stories.filter(story => {
    const date = Date.parse(story.date);
    if (!Number.isFinite(date) || date > now || date <= now - NEWS_WINDOW_MS) return false;
    const titleKey = story.title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
    const url = new URL(story.url);
    for (const key of [...url.searchParams.keys()]) {
      if (/^(?:utm_|ref$|fbclid$|gclid$)/i.test(key)) url.searchParams.delete(key);
    }
    const urlKey = url.hostname.replace(/^www\./, "") + url.pathname + url.search;
    if (seen.has(titleKey) || seen.has(urlKey)) return false;
    seen.add(titleKey);
    seen.add(urlKey);
    return true;
  }).slice(0, NEWS_LIMIT);
}

const takeaways: Record<Topic, string> = {
  AI: "Look for the model or workflow being evaluated, what it was compared with, and which limitations the source actually reports.",
  Development: "Check which versions and environments are affected, then try a small matching example before changing a project.",
  Hardware: "Compare only like-for-like tests. Separate announced specifications from independent measurements and actual availability.",
  Platforms: "Check which regions, devices, or account types are covered before assuming the change applies to your setup.",
  Technology: "Read the original for the evidence and context, and distinguish confirmed facts from predictions or announcements.",
};

export function buildBrief(story: NewsStory, editorial?: { lead: string; takeaway: string }): NewsBrief {
  const { context: _context, ...publicStory } = story;
  const lead = story.feed === "Hacker News"
    ? `This story from ${story.publisher} appeared in the Hacker News technology selection. The date shown is when the link was submitted there.`
    : `Coverage from ${story.publisher}, selected from the Google News technology feed. Follow the source link for the full report.`;
  return {
    ...publicStory,
    lead: editorial?.lead || lead,
    takeaway: editorial?.takeaway || takeaways[story.topic],
    kind: editorial ? "AI-assisted brief" : "Automatic brief",
  };
}
