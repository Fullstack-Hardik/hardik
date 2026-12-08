import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Orbit, PanelsTopLeft, Search, Server, Workflow } from "lucide-react";
import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/space",
  "Space: Web Development, AI & SEO Resources",
  "Hardik Yadav’s curated developer resources for frontend, backend, AI integrations and technical SEO, with small projects to practice.",
);

const topics = [
  {
    id: "frontend",
    number: "01",
    title: "Frontend",
    description: "Build a page with HTML and CSS, then give it useful behavior with JavaScript.",
    Icon: PanelsTopLeft,
    resources: [
      { name: "Learn web development", source: "MDN", href: "https://developer.mozilla.org/en-US/docs/Learn_web_development" },
      { name: "Learn React", source: "React", href: "https://react.dev/learn" },
    ],
    practice: "Build a responsive project card and add a filter that works with the keyboard.",
  },
  {
    id: "backend",
    number: "02",
    title: "Backend & full stack",
    description: "Connect a real user action to a route, a data layer and a response.",
    Icon: Server,
    resources: [
      { name: "Learn Node.js", source: "Node.js", href: "https://nodejs.org/learn" },
      { name: "Build a full-stack dashboard", source: "Next.js", href: "https://nextjs.org/learn" },
    ],
    practice: "Create a small notes API, then show loading, empty and error states in its frontend.",
  },
  {
    id: "ai",
    number: "03",
    title: "AI integration",
    description: "Understand how an AI app connects to tools and what happens when it streams a reply.",
    Icon: Workflow,
    resources: [
      { name: "What is MCP?", source: "MCP project", href: "https://modelcontextprotocol.io/docs/getting-started/intro" },
      { name: "Prefill, decode and the KV cache", source: "Portfolio blog", href: "/blog/ai-inference-prefill-decode-kv-cache-explained" },
    ],
    practice: "Sketch a read-only article assistant. Decide what it can read and what it should do if it finds no answer.",
  },
  {
    id: "seo",
    number: "04",
    title: "Technical SEO",
    description: "Make pages easy for people and search engines to find and understand.",
    Icon: Search,
    resources: [
      { name: "SEO Starter Guide", source: "Google Search Central", href: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
      { name: "SEO metadata in Next.js", source: "Portfolio blog", href: "/blog/nextjs-seo-metadata" },
    ],
    practice: "Check a public page’s title, canonical URL, internal links and sitemap entry.",
  },
];

export default function SpacePage() {
  return (
    <main className="relative min-h-screen bg-[#080808] text-white">
      <Navbar />
      <section className="border-b border-white/10 bg-[radial-gradient(ellipse_at_80%_25%,#3d2117_0%,transparent_52%)]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-14 pt-32 sm:px-10 lg:grid-cols-[1fr_280px] lg:pb-20 lg:pt-40">
          <div>
            <p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.25em] text-orange-300"><Braces className="size-4" aria-hidden="true" /> Hardik Yadav’s resource library</p>
            <h1 className="text-6xl font-semibold tracking-tight sm:text-8xl">Space<span className="text-orange-400">.</span></h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-300">Learn web development, AI integration and SEO. Pick a topic, start with a trusted guide, then try one small build.</p>
            <a href="#topics" className="mt-8 inline-flex items-center gap-2 rounded-full bg-orange-300 px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-orange-200 focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-orange-300">
              Explore resources <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>
          <div aria-hidden="true" className="relative hidden aspect-square place-items-center rounded-full border border-orange-300/20 lg:grid">
            <div className="absolute inset-5 rounded-full border border-dashed border-orange-300/20" />
            <div className="absolute inset-12 rounded-full border border-white/10" />
            <Orbit className="size-32 stroke-[0.7] text-orange-300" />
          </div>
        </div>
      </section>

      <div id="topics" className="mx-auto max-w-7xl scroll-mt-6 px-6 py-16 sm:px-10 lg:py-24">
        <h2 className="mb-6 text-3xl font-semibold tracking-tight sm:text-4xl">Choose a topic</h2>
        <nav aria-label="Space topics" className="mb-10 flex flex-wrap gap-2">
          {topics.map(({ id, title }) => <a key={id} href={`#${id}`} className="rounded-full border border-white/15 px-4 py-2 text-sm text-zinc-200 hover:border-orange-300 hover:text-orange-200">{title}</a>)}
        </nav>
        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          {topics.map(({ id, number, title, description, Icon, resources, practice }) => (
            <section key={id} id={id} aria-labelledby={`${id}-title`} className="scroll-mt-6 rounded-2xl border border-white/10 bg-zinc-900/60 p-5 sm:p-7">
              <div className="mb-5 flex items-center justify-between">
                <Icon className="size-10 rounded-xl bg-orange-300/10 p-2 text-orange-300" aria-hidden="true" />
                <span aria-hidden="true" className="text-xs tracking-[.2em] text-zinc-400">{number}</span>
              </div>
              <h3 id={`${id}-title`} className="text-xl font-semibold sm:text-2xl">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">{description}</p>
              <ul className="my-5 divide-y divide-white/10 border-y border-white/10">
                {resources.map(({ href, name, source }) => {
                  const contents = <><span><span className="block font-medium">{name}</span><span className="text-xs text-zinc-400">{source}</span></span>{href.startsWith("/") ? <ArrowRight className="size-4 shrink-0 text-orange-300" aria-hidden="true" /> : <ArrowUpRight className="size-4 shrink-0 text-orange-300" aria-hidden="true" />}</>;
                  const style = "flex items-center justify-between gap-4 rounded px-1 py-3 text-sm text-zinc-100 hover:text-orange-200 focus-visible:outline focus-visible:outline-orange-300";
                  return <li key={href}>{href.startsWith("/") ? <Link href={href} className={style}>{contents}</Link> : <a href={href} className={style}>{contents}</a>}</li>;
                })}
              </ul>
              <p className="rounded-xl bg-black/35 p-4 text-sm leading-relaxed text-zinc-300"><strong className="mr-1.5 text-orange-200">Try it:</strong>{practice}</p>
            </section>
          ))}
        </div>
        <Link href="/blog" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-orange-300 underline underline-offset-4">Browse all portfolio articles <ArrowRight className="size-4" aria-hidden="true" /></Link>
      </div>
      <Footer />
    </main>
  );
}
