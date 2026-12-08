"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = ["Web Development", "AI Solutions", "Consulting", "Beginner Coding"];

const faqContent: Record<string, { question: string; answer: string }[]> = {
  "Web Development": [
    {
      question: "What is web development?",
      answer: "Web development involves building, creating, and maintaining websites. It includes aspects such as web design, web publishing, web programming, and database management."
    },
    {
      question: "What programming languages are essential for web development?",
      answer: "Essential languages include HTML, CSS, and JavaScript for the frontend. For the backend, Node.js, Python, or Go are highly recommended depending on the use case."
    },
    {
      question: "What's the difference between front-end and back-end development?",
      answer: "Front-end development focuses on the visual and interactive parts of a website (what the user sees). Back-end deals with the server, database, and application logic (what happens behind the scenes)."
    },
    {
      question: "How long does it typically take to develop a website?",
      answer: "A basic website can take 2-4 weeks, while complex full-stack web applications or e-commerce platforms can take 3-6 months depending on requirements."
    },
    {
      question: "What is responsive web design?",
      answer: "Responsive web design is an approach that ensures web pages render well on a variety of devices and window or screen sizes, from mobile phones to desktop monitors."
    },
    {"question": "What kinds of websites and apps do you build?", "answer": "I build company websites, portfolios, content sites, and web apps such as internal dashboards. Tell me what visitors or staff need to do, and we can pick a project scope around that."},
    {"question": "How much does a custom website cost?", "answer": "There is no single price. A few informational pages and a site with login, an admin panel, and payments are different projects. Send your page list, must-have features, and target date for a scoped quote. Ask for hosting and ongoing support to be listed separately."},
    {"question": "How long does a website take to build?", "answer": "It depends on the scope and how quickly copy, images, and feedback are ready. A design preview and a review round help catch misunderstandings before development. The schedule should show when I need your input as well as when I can deliver."},
    {"question": "Should I choose a static website or a full-stack application?", "answer": "Use a static or pre-rendered site for services, portfolios, or pages that rarely change. Add a backend when the product needs accounts, permissions, payments, bookings, or data that users can edit. A site can still serve fast public pages while using a backend for private features."},
    {"question": "Can I edit pages and blog posts without touching code?", "answer": "Yes, if a CMS or an admin panel is included in the scope. A useful setup lets editors save drafts, preview them, and publish separately from deployment. For a small site with rare updates, a file-based blog may be simpler."},
    {"question": "Can Google index a dynamic blog or a page backed by a database?", "answer": "Yes. Give each published page a public URL, serve the article content in the HTML where practical, link it from the site, and add it to the sitemap. Private drafts should stay out of search. Being indexable does not guarantee appearing in results."},
    {"question": "What should a website include for technical SEO?", "answer": "At minimum, give each page a specific title and canonical URL, use crawlable navigation and clear headings, and test the sitemap and mobile experience. I also check the site for broken links and missing or unnecessarily large images."},
    {"question": "Can you guarantee the first spot in Google or in AI search?", "answer": "No. I can improve how easily people and search engines find and understand the site. Ranking and AI citations are decided by the search platform, not by a setting that a developer can turn on."},
    {"question": "Can you help with a site that feels slow on mobile?", "answer": "Yes. First I check whether the delay comes from large images or video, scripts, rendering, or the server. Then I prioritize changes by what users actually experience, such as whether the page responds promptly to a tap or starts showing useful content quickly."},
    {"question": "Who owns the domain and hosting after launch?", "answer": "For a client website, I recommend registering the domain and hosting under the client’s account and granting developer access as needed. We should agree up front who pays renewals and who handles updates, backups, and support."}
  ],
  "AI Solutions": [
    {
      question: "How do you integrate AI into existing software?",
      answer: "I integrate AI by connecting to advanced LLM APIs (like OpenAI or Anthropic), building custom vector databases for retrieval-augmented generation (RAG), and designing seamless conversational interfaces."
    },
    {
      question: "Can AI improve my website's performance?",
      answer: "Yes! AI can automate customer support via chatbots, personalize user experiences, and analyze data to provide predictive insights, drastically improving engagement."
    },
    {
      question: "Is AI integration secure?",
      answer: "Security is paramount. All AI integrations are built with strict data sanitization, secure API handling, and enterprise-grade encryption to protect user data."
    },
    {"question": "When does an AI feature make sense for a website?", "answer": "Start with a task a user already has trouble finishing. A searchable help assistant can make sense if it can answer from reliable documents. A normal search or filter is often a better fit when users just need to find an item quickly."},
    {"question": "Can we use AI to draft posts or FAQs?", "answer": "Yes. I recommend reviewing the draft, checking sources and examples, and adding original project details before publishing. A queue of reviewed drafts is more useful than a daily feed of generic articles."},
    {"question": "What should I share before asking for a quote?", "answer": "Send the site’s goal, audience, key pages or features, any existing domain or design references, and the earliest useful launch date. If you already have content or a budget range, include it so I can recommend a realistic first release."}
  ],
  "Consulting": [
    {
      question: "Do you offer technical consulting?",
      answer: "Yes, I offer technical consulting for startups and enterprises looking to scale their digital infrastructure or migrate to modern frameworks like Next.js."
    },
    {
      question: "How do we start a project together?",
      answer: "You can reach out via the Contact page. We'll schedule a discovery call to discuss your business needs, technical requirements, and project timeline."
    },
    {"question": "Who is Hardik Yadav?", "answer": "Hardik Yadav (हार्दिक यादव) is a full-stack web developer in Saharanpur, India. He builds websites and web apps with React, Next.js and Node.js."},
    {"question": "Where can I see Hardik Yadav’s GitHub and project work?", "answer": "Hardik uses Fullstack-Hardik on GitHub. The portfolio’s Projects page shows examples of websites and web apps, what they do, and the technologies they use."},
    {"question": "Where can I read Hardik’s web development and AI articles?", "answer": "The portfolio blog covers React, Next.js, Node.js, and systems topics such as MCP, AI inference, and GPU manufacturing."}
  ],
  "Beginner Coding": [
    {
      question: "Which programming language should I learn first in 2026?",
      answer: "JavaScript is highly recommended because it runs in every browser and powers both frontend and backend development. Python is a great alternative if you are interested in data or AI."
    },
    {
      question: "Do I need a computer science degree to start coding?",
      answer: "No. A large share of working developers are self-taught or came through bootcamps. What matters most to employers is what you can build and demonstrate."
    },
    {
      question: "Should I learn a framework like React right away?",
      answer: "No. Learn plain JavaScript first. Frameworks make much more sense once you understand the core problems they are solving."
    },
    {"question": "Where should I start if I am new to web development?", "answer": "Build a small page with HTML and CSS, then use JavaScript to validate a form or filter a list. That gives you a reason to learn layout, events, and state before you add a framework."},
    {"question": "Should I learn React or Next.js first?", "answer": "Start with React components, props, state, and forms. Once you can build a small React app, add Next.js when you need routing, server-rendered content, or a project with frontend and server code together."},
    {"question": "What is the difference between frontend and backend?", "answer": "The frontend handles the screen and the user’s interactions. The backend handles work that must stay on the server, such as checking permissions and writing data. For example, a checkout button is frontend, but checking the price and recording the order are backend work."}
  ]
};

export default function TabbedFaq() {
  const [activeTab, setActiveTab] = useState(categories[0]);

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-8">
      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 mb-8">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveTab(category)}
            type="button"
            aria-pressed={activeTab === category}
            className={cn(
              "px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300",
              activeTab === category
                ? "bg-white text-black shadow-lg"
                : "bg-[#111111] text-zinc-400 hover:text-white hover:bg-[#222222] border border-white/5"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {categories.map((category) => (
        <div key={category} hidden={activeTab !== category} className="space-y-4">
          {faqContent[category].map(({ question, answer }) => (
            <details key={question} className="group w-full overflow-hidden rounded-2xl border border-white/5 bg-[#111111] transition-colors hover:bg-[#151515]">
              <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-4 p-6 text-left [&::-webkit-details-marker]:hidden">
                <span className="text-lg font-medium text-white">{question}</span>
                <Plus className="size-5 shrink-0 text-zinc-400 group-open:hidden" aria-hidden="true" />
                <Minus className="hidden size-5 shrink-0 text-zinc-400 group-open:block" aria-hidden="true" />
              </summary>
              <p className="p-6 pt-0 text-base leading-relaxed text-zinc-400">{answer}</p>
            </details>
          ))}
        </div>
      ))}
    </div>
  );
}
