import Link from "next/link";
import { Plus } from "lucide-react";
import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { BIO, GITHUB_URL } from "@/lib/site";

const sections = [
  { id: "about-hardik", title: "About Hardik Yadav", questions: [
    { q: "Who is Hardik Yadav?", a: BIO + " He built HRDKPen, a coding workspace, and has worked on dashboard projects such as VertexCRM.", href: "/about", label: "Read Hardik’s profile" },
    { q: "Where can I see Hardik Yadav’s GitHub and project work?", a: "Hardik uses Fullstack-Hardik on GitHub. The portfolio’s Projects page shows examples of websites and web apps, what they do, and the technologies they use.", href: GITHUB_URL, label: "Open GitHub profile" },
    { q: "Where can I read Hardik’s web development and AI articles?", a: "The portfolio blog covers React, Next.js, Node.js, and systems topics such as MCP, AI inference, and GPU manufacturing.", href: "/blog", label: "Browse all articles" },
  ] },
  { id: "website-development", title: "Website development", questions: [
    { q: "What kinds of websites and apps do you build?", a: "I build company websites, portfolios, content sites, and web apps such as internal dashboards. Tell me what visitors or staff need to do, and we can pick a project scope around that.", href: "/projects", label: "See website and app projects" },
    { q: "How much does a custom website cost?", a: "There is no single price. A few informational pages and a site with login, an admin panel, and payments are different projects. Send your page list, must-have features, and target date for a scoped quote. Ask for hosting and ongoing support to be listed separately." },
    { q: "How long does a website take to build?", a: "It depends on the scope and how quickly copy, images, and feedback are ready. A design preview and a review round help catch misunderstandings before development. The schedule should show when I need your input as well as when I can deliver." },
    { q: "Should I choose a static website or a full-stack application?", a: "Use a static or pre-rendered site for services, portfolios, or pages that rarely change. Add a backend when the product needs accounts, permissions, payments, bookings, or data that users can edit. A site can still serve fast public pages while using a backend for private features." },
    { q: "Can I edit pages and blog posts without touching code?", a: "Yes, if a CMS or an admin panel is included in the scope. A useful setup lets editors save drafts, preview them, and publish separately from deployment. For a small site with rare updates, a file-based blog may be simpler." },
  ] },
  { id: "seo-and-hosting", title: "Search, performance and hosting", questions: [
    { q: "Can Google index a dynamic blog or a page backed by a database?", a: "Yes. Give each published page a public URL, serve the article content in the HTML where practical, link it from the site, and add it to the sitemap. Private drafts should stay out of search. Being indexable does not guarantee appearing in results." },
    { q: "What should a website include for technical SEO?", a: "At minimum, give each page a specific title and canonical URL, use crawlable navigation and clear headings, and test the sitemap and mobile experience. I also check the site for broken links and missing or unnecessarily large images." },
    { q: "Can you guarantee the first spot in Google or in AI search?", a: "No. I can improve how easily people and search engines find and understand the site. Ranking and AI citations are decided by the search platform, not by a setting that a developer can turn on." },
    { q: "Can you help with a site that feels slow on mobile?", a: "Yes. First I check whether the delay comes from large images or video, scripts, rendering, or the server. Then I prioritize changes by what users actually experience, such as whether the page responds promptly to a tap or starts showing useful content quickly." },
    { q: "Who owns the domain and hosting after launch?", a: "For a client website, I recommend registering the domain and hosting under the client’s account and granting developer access as needed. We should agree up front who pays renewals and who handles updates, backups, and support." },
  ] },
  { id: "learning-web-development", title: "Learning web development", questions: [
    { q: "Where should I start if I am new to web development?", a: "Build a small page with HTML and CSS, then use JavaScript to validate a form or filter a list. That gives you a reason to learn layout, events, and state before you add a framework." },
    { q: "Should I learn React or Next.js first?", a: "Start with React components, props, state, and forms. Once you can build a small React app, add Next.js when you need routing, server-rendered content, or a project with frontend and server code together." },
    { q: "What is the difference between frontend and backend?", a: "The frontend handles the screen and the user’s interactions. The backend handles work that must stay on the server, such as checking permissions and writing data. For example, a checkout button is frontend, but checking the price and recording the order are backend work." },
  ] },
  { id: "ai-and-collaboration", title: "AI and working together", questions: [
    { q: "When does an AI feature make sense for a website?", a: "Start with a task a user already has trouble finishing. A searchable help assistant can make sense if it can answer from reliable documents. A normal search or filter is often a better fit when users just need to find an item quickly." },
    { q: "Can we use AI to draft posts or FAQs?", a: "Yes. I recommend reviewing the draft, checking sources and examples, and adding original project details before publishing. A queue of reviewed drafts is more useful than a daily feed of generic articles." },
    { q: "What should I share before asking for a quote?", a: "Send the site’s goal, audience, key pages or features, any existing domain or design references, and the earliest useful launch date. If you already have content or a budget range, include it so I can recommend a realistic first release.", href: "/contact", label: "Contact Hardik" },
  ] },
];

export default function FAQsPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Navbar />
      <div className="mx-auto max-w-4xl px-6 pb-24 pt-28 md:pt-40">
        <header className="mb-12">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-orange-400">Hardik Yadav · FAQs</p>
          <h1 className="mb-5 text-4xl font-bold tracking-tight md:text-6xl">Website development FAQs</h1>
          <p className="max-w-2xl text-lg text-zinc-300">Practical answers about working with Hardik, planning a website, and making it easier to find in search.</p>
          <nav aria-label="FAQ categories" className="mt-8 flex flex-wrap gap-3">
            {sections.map(({ id, title }) => <a key={id} href={`#${id}`} className="rounded-full border border-zinc-700 px-4 py-2 text-sm text-zinc-200 hover:border-orange-400">{title}</a>)}
          </nav>
        </header>
        {sections.map(({ id, title, questions }, sectionIndex) => (
          <section className="mb-12 scroll-mt-8" id={id} key={id} aria-labelledby={`${id}-heading`}>
            <h2 className="mb-4 text-2xl font-semibold" id={`${id}-heading`}>{title}</h2>
            <div className="space-y-3">
              {questions.map(({ q, a, href, label }, index) => (
                <details className="group rounded-2xl border border-white/10 bg-[#111] open:border-orange-400/40" key={q} open={sectionIndex === 0 && index === 0 ? true : undefined}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 text-base font-medium focus-visible:outline focus-visible:outline-orange-400 [&::-webkit-details-marker]:hidden">
                    {q}<Plus className="size-5 shrink-0 text-orange-400 transition-transform group-open:rotate-45" aria-hidden="true" />
                  </summary>
                  <div className="space-y-3 px-5 pb-5 leading-relaxed text-zinc-300">
                    <p>{a}</p>
                    {href && (href.startsWith("/") ? <Link className="text-orange-300 underline underline-offset-4" href={href}>{label}</Link> : <a className="text-orange-300 underline underline-offset-4" href={href}>{label}</a>)}
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
      <Footer />
    </main>
  );
}
