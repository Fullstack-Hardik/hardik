import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Braces, CircleHelp, Compass, GitBranch, Orbit, Sparkles } from "lucide-react";
import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/space",
  "Space: Courses, Developer Help & Workflows",
  "Hardik Yadav’s developer hub: learn where to start, compare courses, find answers, follow project workflows, and explore practical AI use cases.",
);

const sections = [
  { id: "how-to-start", label: "How to start", Icon: Compass },
  { id: "top-courses", label: "Top courses", Icon: BookOpen },
  { id: "help-desk", label: "Help Desk", Icon: CircleHelp },
  { id: "workflows", label: "Workflows", Icon: GitBranch },
  { id: "ai-use-cases", label: "AI use cases", Icon: Sparkles },
];

const roadmap = [
  { title: "Start with the browser", body: "Use HTML, CSS, and JavaScript to build one responsive page. Add a filter or a form before reaching for a framework.", href: "https://developer.mozilla.org/en-US/docs/Learn_web_development", link: "Start with MDN" },
  { title: "Connect frontend and backend", body: "Build a notes app. Send a request from the UI, validate it on the server, and render loading, empty and error states.", href: "/playground", link: "Try a Playground demo" },
  { title: "Ship a small project", body: "Deploy one working version, test it on your phone, write a short README, and link it from your portfolio.", href: "/blog/how-to-start-coding", link: "Read the beginner roadmap" },
];

const courses = [
  { title: "CS50x: Introduction to Computer Science", source: "Harvard · Foundations", body: "Start here if you want structured problem-solving practice and a grounding in computing before specializing.", href: "https://cs50.harvard.edu/x/" },
  { title: "Full Stack Open", source: "University of Helsinki · Full stack", body: "Choose this once you know basic JavaScript and want practice connecting a frontend, server, and database.", href: "https://fullstackopen.com/en/" },
  { title: "Learn Next.js", source: "Next.js team · Project course", body: "A good next step after React. Build a dashboard while learning routing, data fetching and deployment.", href: "https://nextjs.org/learn" },
  { title: "LLM Course", source: "Hugging Face · AI foundations", body: "Pick this if you know some Python and want to understand transformers, tokenizers and common model workflows.", href: "https://huggingface.co/learn/llm-course/chapter1/1" },
];

const answers = [
  { question: "My frontend is working, but it won’t talk to the backend. Where do I look?", answer: "Open the Network tab, submit the form once and check the request URL, status and response. If there is no request, check your submit handler. If you get a 4xx response, compare the method and body with your API contract." },
  { question: "It works locally but not after deployment. What should I check?", answer: "Open the deployment logs and find the first error. Check the build command, environment variables and filename casing. Reproduce the production build locally before changing several things at once." },
  { question: "How do I ask for help with a project?", answer: "Share the expected result, actual result, steps to reproduce it, and one useful error message or screenshot. If the project is public, add its URL and the affected file. Remove passwords, API keys and private data." },
];

const workflows = [
  { title: "Build and ship a feature", steps: ["Write down what the user should be able to do.", "Build the smallest working version and handle failure states.", "Test on mobile and desktop, then deploy a preview and review it."] },
  { title: "Debug a broken page", steps: ["Reproduce the problem with the smallest set of steps.", "Read the first relevant console, network or build error.", "Change one thing, rerun the original scenario, then check for regressions."] },
  { title: "Publish an indexable page", steps: ["Write a specific title, clear headings and useful original content.", "Check the canonical URL, navigation link and sitemap entry.", "After deploy, inspect the URL in Search Console and track impressions."] },
];

const useCases = [
  { title: "Answer questions from public guides", body: "Give an assistant a small set of help articles to search. Return sources with each answer, and say when the guides don’t contain an answer." },
  { title: "Turn feedback into draft tasks", body: "Group sample feedback into themes and draft tasks with examples. A person should review priorities and remove duplicates before anything is assigned." },
  { title: "Draft alt text for images", body: "Use AI to propose short descriptions, then check them against the actual image and page context. Keep decorative images silent for screen readers." },
];

const box = "rounded-2xl border border-white/10 bg-zinc-900/65 p-5 sm:p-6";
const textLink = "inline-flex items-center gap-2 text-sm font-semibold text-orange-300 underline underline-offset-4 hover:text-orange-200 focus-visible:outline focus-visible:outline-orange-300";
const sectionStyle = "scroll-mt-6 border-b border-white/10 pb-12 sm:pb-16";

function SectionTitle({ id, summary }: { id: string; summary: string }) {
  const { label, Icon } = sections.find((section) => section.id === id)!;
  return (
    <header className="mb-6">
      <div className="mb-3 flex items-center gap-3">
        <Icon className="size-9 rounded-xl bg-orange-300/10 p-2 text-orange-300" aria-hidden="true" />
        <h2 id={`${id}-heading`} className="text-3xl font-semibold tracking-tight sm:text-4xl">{label}</h2>
      </div>
      <p className="max-w-2xl text-zinc-300">{summary}</p>
    </header>
  );
}

export default function SpacePage() {
  return (
    <main className="relative min-h-screen bg-[#080808] text-white">
      <Navbar />
      <section className="border-b border-white/10 bg-[radial-gradient(ellipse_at_80%_25%,#3d2117_0%,transparent_52%)]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-14 pt-32 sm:px-10 lg:grid-cols-[1fr_280px] lg:pb-20 lg:pt-40">
          <div>
            <p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.25em] text-orange-300"><Braces className="size-4" aria-hidden="true" /> Hardik Yadav’s developer hub</p>
            <h1 className="text-6xl font-semibold tracking-tight sm:text-8xl">Space<span className="text-orange-400">.</span></h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-300">Start learning, get unstuck, and turn what you learn into a working project.</p>
            <a href="#how-to-start" className="mt-8 inline-flex items-center gap-2 rounded-full bg-orange-300 px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-orange-200 focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-orange-300">
              Find your starting point <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>
          <div aria-hidden="true" className="relative hidden aspect-square place-items-center rounded-full border border-orange-300/20 lg:grid">
            <div className="absolute inset-5 rounded-full border border-dashed border-orange-300/20" />
            <div className="absolute inset-12 rounded-full border border-white/10" />
            <Orbit className="size-32 stroke-[0.7] text-orange-300" />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-10 sm:py-16">
        <nav aria-label="Space sections" className="mb-12 flex flex-wrap gap-2 sm:mb-16">
          {sections.map(({ id, label }) => <a key={id} href={`#${id}`} className="rounded-full border border-white/15 px-4 py-2 text-sm text-zinc-200 hover:border-orange-300 hover:text-orange-200">{label}</a>)}
        </nav>

        <div className="space-y-12 sm:space-y-16">
          <section id="how-to-start" aria-labelledby="how-to-start-heading" className={sectionStyle}>
            <SectionTitle id="how-to-start" summary="Go from one working page to one deployed project." />
            <ol className="grid gap-4 md:grid-cols-3">
              {roadmap.map(({ title, body, href, link }, index) => (
                <li key={title} className={box}>
                  <span className="text-sm font-semibold text-orange-300">Step {index + 1}</span>
                  <h3 className="mt-2 text-xl font-semibold">{title}</h3>
                  <p className="mb-4 mt-2 text-sm leading-relaxed text-zinc-300">{body}</p>
                  {href.startsWith("/") ? <Link href={href} className={textLink}>{link}<ArrowRight className="size-4" aria-hidden="true" /></Link> : <a href={href} className={textLink}>{link}<ArrowUpRight className="size-4" aria-hidden="true" /></a>}
                </li>
              ))}
            </ol>
          </section>

          <section id="top-courses" aria-labelledby="top-courses-heading" className={sectionStyle}>
            <SectionTitle id="top-courses" summary="Pick one course for your current level instead of trying to follow all four at once." />
            <ul className="grid gap-4 sm:grid-cols-2">
              {courses.map(({ title, source, body, href }) => (
                <li key={title} className={box}>
                  <p className="mb-2 text-xs font-medium text-orange-300">{source}</p>
                  <h3 className="text-lg font-semibold"><a href={href} className="inline-flex items-center gap-2 hover:text-orange-200">{title}<ArrowUpRight className="size-4 shrink-0" aria-hidden="true" /></a></h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">{body}</p>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              <a href="https://react.dev/learn" className={textLink}>React fundamentals <ArrowUpRight className="size-4" aria-hidden="true" /></a>
              <a href="https://nodejs.org/learn" className={textLink}>Node.js learning guide <ArrowUpRight className="size-4" aria-hidden="true" /></a>
            </div>
          </section>

          <section id="help-desk" aria-labelledby="help-desk-heading" className={sectionStyle}>
            <SectionTitle id="help-desk" summary="Quick first steps for common blockers. Open a question to see what to check." />
            <div className="space-y-3">
              {answers.map(({ question, answer }) => (
                <details key={question} className="rounded-2xl border border-white/10 bg-zinc-900/65">
                  <summary className="cursor-pointer px-5 py-4 font-medium text-zinc-100 hover:text-orange-200">{question}</summary>
                  <p className="px-5 pb-4 text-sm leading-relaxed text-zinc-300">{answer}</p>
                </details>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              <Link href="/faqs" className={textLink}>Browse more FAQs <ArrowRight className="size-4" aria-hidden="true" /></Link>
              <Link href="/contact" className={textLink}>Ask Hardik a question <ArrowRight className="size-4" aria-hidden="true" /></Link>
            </div>
          </section>

          <section id="workflows" aria-labelledby="workflows-heading" className={sectionStyle}>
            <SectionTitle id="workflows" summary="Follow these short checklists when you’re building, debugging, or preparing to launch." />
            <div className="grid gap-4 lg:grid-cols-3">
              {workflows.map(({ title, steps }) => (
                <article key={title} className={box}>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-zinc-300 marker:font-semibold marker:text-orange-300">
                    {steps.map(step => <li key={step}>{step}</li>)}
                  </ol>
                </article>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" className={textLink}>Google’s SEO Starter Guide <ArrowUpRight className="size-4" aria-hidden="true" /></a>
              <Link href="/blog/nextjs-seo-metadata" className={textLink}>Set up SEO metadata in Next.js <ArrowRight className="size-4" aria-hidden="true" /></Link>
            </div>
          </section>

          <section id="ai-use-cases" aria-labelledby="ai-use-cases-heading" className="scroll-mt-6">
            <SectionTitle id="ai-use-cases" summary="Start with a bounded task and sample data. Decide what a useful answer looks like before adding AI." />
            <div className="grid gap-4 lg:grid-cols-3">
              {useCases.map(({ title, body }) => <article key={title} className={box}><h3 className="text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-zinc-300">{body}</p></article>)}
            </div>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              <Link href="/blog/mcp-for-web-developers-tools-resources-permissions" className={textLink}>Read the MCP guide <ArrowRight className="size-4" aria-hidden="true" /></Link>
              <Link href="/blog/ai-inference-prefill-decode-kv-cache-explained" className={textLink}>Understand how AI streams replies <ArrowRight className="size-4" aria-hidden="true" /></Link>
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}
