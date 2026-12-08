"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { NewsResult, Topic } from "@/server/news/model";

const format = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export default function NewsFeed({ result }: { result: NewsResult }) {
  const [active, setActive] = useState<Topic | "All">("All");
  const topics = Array.from(new Set(result.items.map(item => item.topic)));
  const visible = active === "All" ? result.items : result.items.filter(item => item.topic === active);

  if (!result.items.length) {
    return <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-8">
      <h2 className="text-xl font-semibold">{result.status === "unavailable" ? "News is temporarily unavailable" : "No recent stories yet"}</h2>
      <p className="mt-2 max-w-xl text-zinc-400">{result.status === "unavailable" ? "The news sources could not be reached. Try again later." : "Only stories dated within the past seven days appear here. Check back for the next update."}</p>
    </div>;
  }

  return <>
    <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
      <div role="group" aria-label="Filter news by topic" className="flex flex-wrap gap-2">
        {(["All", ...topics] as const).map(topic => <button key={topic} type="button" aria-pressed={active === topic} onClick={() => setActive(topic)}
          className={"rounded-full border px-4 py-2 text-sm font-medium focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-orange-300 " + (active === topic ? "border-orange-300 bg-orange-300 text-zinc-950" : "border-white/15 bg-white/5 text-zinc-200 hover:border-orange-300/70")}>{topic}</button>)}
      </div>
      <p aria-live="polite" className="text-sm text-zinc-400">{visible.length} {visible.length === 1 ? "story" : "stories"}</p>
    </div>
    <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
      {visible.map(item => <article key={item.id} className="flex min-w-0 flex-col rounded-2xl border border-white/10 bg-zinc-900/65 p-5 sm:p-7">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-orange-300/10 px-3 py-1 text-xs font-semibold text-orange-300">{item.topic}</span>
          <time dateTime={item.date} className="text-xs text-zinc-400">{format.format(new Date(item.date))}</time>
        </div>
        <h2 className="break-words text-xl font-semibold leading-tight sm:text-2xl">{item.title}</h2>
        <p className="mt-2 break-words text-xs text-zinc-400">{item.publisher} · {item.kind}</p>
        <p className="mb-5 mt-4 break-words text-sm leading-relaxed text-zinc-300">{item.lead}</p>
        <details className="group mb-5 rounded-xl border border-white/10 bg-black/35">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-3 text-sm font-semibold text-zinc-100 hover:text-orange-200 [&::-webkit-details-marker]:hidden">What to look for <ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" /></summary>
          <p className="break-words px-3 pb-3 text-sm leading-relaxed text-zinc-300">{item.takeaway}</p>
        </details>
        <a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={"Read original: " + item.title}
          className="mt-auto inline-flex items-center gap-2 self-start text-sm font-semibold text-orange-300 underline underline-offset-4 hover:text-orange-200 focus-visible:outline focus-visible:outline-orange-300">Read original <ArrowUpRight className="size-4" aria-hidden="true" /></a>
      </article>)}
    </div>
  </>;
}
