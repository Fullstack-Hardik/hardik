import Link from "next/link";
import { ArrowRight, Radio, TimerReset } from "lucide-react";
import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { pageMetadata } from "@/lib/site";
import { getNews } from "@/server/news/feed";
import NewsFeed from "./NewsFeed";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const metadata = {
  ...pageMetadata("/news", "Technology News", "A rolling seven-day selection of technology news, source links and automated reading notes for developers."),
  robots: { index: false, follow: true },
};

export default async function NewsPage() {
  const result = await getNews();
  const source = result.items[0]?.feed;
  return <main className="relative min-h-screen bg-[#080808] text-white">
    <Navbar />
    <header className="border-b border-white/10 bg-[radial-gradient(ellipse_at_84%_22%,#442219_0%,transparent_54%)]">
      <div className="mx-auto max-w-7xl px-6 pb-14 pt-32 sm:px-10 sm:pb-20 sm:pt-40">
        <p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.24em] text-orange-300"><Radio className="size-4" aria-hidden="true" /> The developer feed</p>
        <h1 className="text-5xl font-semibold leading-tight tracking-tight sm:text-7xl">Technology News<span className="text-orange-400">.</span></h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-300">A seven-day reading list for AI, software and hardware. Start with the brief, then check the original source for the full story.</p>
        <div className="mt-6 flex flex-wrap gap-2 text-xs font-medium text-zinc-200">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5"><TimerReset className="size-4 text-orange-300" aria-hidden="true" /> Last 7 days</span>
          {source && <span className="rounded-full border border-white/15 px-3 py-1.5">Source: {source}</span>}
        </div>
      </div>
    </header>
    <section className="mx-auto max-w-7xl px-6 py-12 sm:px-10 sm:py-16" aria-label="Recent technology stories">
      <NewsFeed result={result} />
      <p className="mt-8 max-w-3xl text-sm leading-relaxed text-zinc-400">Briefs are assembled automatically from feed metadata and are not original reporting. Stories drop out after seven days. {source === "Hacker News" && "Dates on this feed refer to the Hacker News submission, not necessarily the original publication."}</p>
      <Link href="/blog" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-orange-300 underline underline-offset-4">Read the portfolio’s full-length articles <ArrowRight className="size-4" aria-hidden="true" /></Link>
    </section>
    <Footer />
  </main>;
}
