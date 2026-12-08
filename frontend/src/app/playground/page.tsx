import Link from "next/link";
import { ArrowDown, ArrowRight, FlaskConical } from "lucide-react";
import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { pageMetadata } from "@/lib/site";
import { FlexboxLab, RequestLab } from "./Labs";

export const metadata = pageMetadata(
  "/playground",
  "Playground: Interactive Web Development Demos",
  "Try live CSS Flexbox controls and a simulated HTTP request lab. Explore layouts, methods, and status codes without a setup.",
);

export default function PlaygroundPage() {
  return (
    <main className="min-h-screen bg-[#080808] text-white">
      <Navbar />
      <section className="border-b border-white/10 bg-[radial-gradient(ellipse_at_80%_25%,#3d2117_0%,transparent_54%)]">
        <div className="mx-auto max-w-7xl px-6 pb-14 pt-32 sm:px-10 lg:pb-20 lg:pt-40">
          <p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.22em] text-orange-300"><FlaskConical className="size-4" aria-hidden="true" /> Interactive developer labs</p>
          <h1 className="text-[clamp(2.75rem,10vw,7rem)] font-semibold leading-none tracking-tight">Playground<span className="text-orange-400">.</span></h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-300">Build a layout or trace an HTTP request. Change an input and see what happens right here, without an account or editor setup.</p>
          <a href="#flexbox" className="mt-8 inline-flex items-center gap-2 rounded-full bg-orange-300 px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-orange-200 focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-orange-300">
            Try the first lab <ArrowDown className="size-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-6 py-14 sm:px-10 lg:py-20">
        <nav aria-label="Playground labs" className="flex flex-wrap gap-2">
          <a href="#flexbox" className="rounded-full border border-white/15 px-4 py-2 text-sm hover:border-orange-300 hover:text-orange-200">Flexbox Builder</a>
          <a href="#http" className="rounded-full border border-white/15 px-4 py-2 text-sm hover:border-orange-300 hover:text-orange-200">HTTP Request Lab</a>
        </nav>
        <FlexboxLab />
        <RequestLab />
        <Link href="/space" className="inline-flex items-center gap-2 text-sm font-semibold text-orange-300 underline underline-offset-4">Keep learning in Space <ArrowRight className="size-4" aria-hidden="true" /></Link>
      </div>
      <Footer />
    </main>
  );
}
