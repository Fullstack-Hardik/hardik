import { test } from "node:test";
import assert from "node:assert/strict";
import { buildBrief, freshStories, hnStory, newsDate, NEWS_WINDOW_MS, rapidStories, safeUrl } from "../src/server/news/model.ts";

const now = Date.parse("2026-12-08T14:00:00Z");
const date = offset => new Date(now + offset).toISOString();

test("normalizes provider timestamps, nested publisher fields and safe source URLs", () => {
  const rows = rapidStories({ data: { items: [
    { title: "New AI compiler &amp; tools", newsUrl: "https://example.org/article#top", timestamp: String((now - 1000) / 1000), publisher: { name: "Example Tech" }, summary: "<b>Public reporting</b>" },
    { title: "NVIDIA hardware", url: "", link: "https://example.net/chips", publishedAt: date(-3000), source: "Example Hardware" },
    { title: "Bad URL", link: "javascript:alert(1)", date: date(-1000) },
    { title: "Invalid date", link: "https://example.org/lost", date: "yesterday" },
  ] } });
  assert.equal(rows.length, 2);
  assert.equal(rows[0].title, "New AI compiler & tools");
  assert.equal(rows[0].date, date(-1000));
  assert.equal(rows[0].url, "https://example.org/article");
  assert.equal(rows[0].publisher, "Example Tech");
  assert.equal(rows[0].context, "Public reporting");
  assert.equal(rows[1].topic, "Hardware");
});

test("drops seven-day-old, future and duplicate headlines while preserving ranking", () => {
  const rows = rapidStories([
    { title: "AI model benchmark", url: "https://example.org/a?utm_source=x", date: date(-1000) },
    { title: "AI model benchmark!", url: "https://example.net/duplicate", date: date(-2000) },
    { title: "Same link", url: "https://example.org/a?utm_source=y", date: date(-3000) },
    { title: "Expired software", url: "https://example.org/expired", date: date(-NEWS_WINDOW_MS) },
    { title: "Future coverage", url: "https://example.org/future", date: date(1000) },
    { title: "Recent compiler release", url: "https://example.org/near-limit", date: date(-NEWS_WINDOW_MS + 1) },
  ]);
  assert.deepEqual(freshStories(rows, now).map(x => x.title), ["AI model benchmark", "Recent compiler release"]);
});

test("public fallback uses only topical stories and never serializes provider excerpts", () => {
  const story = hnStory({ type: "story", url: "https://example.org/javascript", title: "JavaScript API releases", time: (now - 1000) / 1000 });
  assert.equal(story?.publisher, "example.org");
  const brief = buildBrief({ ...story, context: "not for display" });
  assert.equal(brief.kind, "Automatic brief");
  assert(!Object.hasOwn(brief, "context"));
  assert.equal(hnStory({ type: "job", title: "Python engineer", url: "https://example.org/job", time: now / 1000 }), undefined);
  assert.equal(hnStory({ type: "story", title: "General local election", url: "https://example.org/local", time: now / 1000 }), undefined);
  assert.equal(newsDate(1e100), undefined);
  assert.equal(safeUrl("http://127.0.0.1/admin"), "");
  assert.equal(safeUrl("https://user:pass@example.org/"), "");
});
