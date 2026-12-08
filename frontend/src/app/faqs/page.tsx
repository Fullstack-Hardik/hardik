"use client";

import { useEffect, useState, type CSSProperties } from "react";
import GlyphPortal from "@/components/ui/glyph-portal";
import Beams from "@/components/ui/Beams";
import { Footer } from "@/components/ui/Footer";
import Navbar from "@/components/ui/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import FaqSection from "@/components/ui/habit-faq-scroller";
import TabbedFaq from "@/components/ui/TabbedFaq";


const faqData = {
  mainTitle: "Frequently Asked Questions",
  mainSubtitle: "Have questions? We've got answers. If you can't find what you're looking for, feel free to contact us.",
  rows: [
    {
      id: 'row1',
      speed: '25s',
      direction: 'left' as const,
      faqItems: [
        { id: 'q1', question: "Who is Hardik Yadav?", answer: "A full-stack developer & AI builder." },
        { id: 'q2', question: "What tech stack?", answer: "React, Next.js, Node.js, AI." },
        { id: 'q3', question: "Location?", answer: "Saharanpur, India." },
      ]
    }
  ]
};

export default function FAQsPage() {
  const [currentWord, setCurrentWord] = useState("FAQS");
  const [fontFamily, setFontFamily] = useState("Arial, sans-serif");
  const [showBeams, setShowBeams] = useState(false);

  useEffect(() => {
    setFontFamily(getComputedStyle(document.body).fontFamily);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!reduced.matches) {
      const probe = document.createElement("canvas").getContext("webgl2");
      if (probe && !probe.isContextLost()) {
        probe.getExtension("WEBGL_lose_context")?.loseContext();
        setShowBeams(true);
      }
    }
    if (reduced.matches) return;
    const timer = setInterval(() => {
      setCurrentWord(prev => prev === "FAQS" ? "ANSWERS" : "FAQS");
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
      <main className="w-full bg-[#050505] selection:bg-[#ff5800] selection:text-white">
        <div
          tabIndex={0}
          role="region"
          aria-label="Answers. Scroll to step inside."
          style={{ width: "100%", background: "#050505" }}
        >
          <GlyphPortal
            word={currentWord}
            fontFamily={fontFamily}
            fontWeight={900}
            scrollLength={2.4}
            interactive={true}
            annotations={false}
            enterLabel="Find Answers"
            background={
              <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_70%,#2d1b13,transparent_70%)]">
                {showBeams && <Beams
                  backgroundColor="#050505"
                  beamColor="#ffffff"
                  lightColor="#ffbb88"
                  noiseIntensity={0.8}
                  speed={1.5}
                  scale={0.4}
                />}
                <div
                  className="absolute inset-0 backdrop-blur-[12px] bg-[#050505]/30 pointer-events-none transition-opacity duration-300"
                  style={{
                    opacity: 'calc(var(--gp-progress, 0) * 1.5)'
                  }}
                />
              </div>
            }
            style={{
              fontFamily: fontFamily,
              "--gp-paper": "#050505",
              "--gp-ink": "#ffffff",
              "--gp-field": "#050505",
              "--gp-foreground": "#ffffff"
            } as CSSProperties}
            front={
              <>
                <Navbar zIndex={50} />

                <div className="absolute bottom-[10%] left-0 right-0 flex justify-center pointer-events-none">
                  <span className="text-[#ffffff] text-sm tracking-widest uppercase animate-pulse opacity-70">Scroll to enter ↓</span>
                </div>
              </>
            }
          >
            {/* CONTENT INSIDE THE PORTAL */}
            <div className="w-full max-w-5xl mx-auto px-6 pt-32 pb-24 md:pt-40 md:pb-32 flex flex-col items-center min-h-screen relative z-10 pointer-events-auto overflow-x-hidden">
              <div className="w-full flex justify-center mb-20">
                <FaqSection data={faqData} />
              </div>

              <div className="w-full mb-12">
                <TabbedFaq />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mt-32 p-12 md:p-16 rounded-[3rem] bg-zinc-900/50 border border-white/5 w-full text-center relative overflow-hidden backdrop-blur-xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#ffffff]/10 to-transparent pointer-events-none" />
                <div className="relative z-10 flex flex-col items-center">
                  <h3 className="text-3xl font-bold text-white mb-6 tracking-tight">Still have questions?</h3>
                  <p className="text-xl text-zinc-400 mb-10 max-w-lg mx-auto">
                    Can't find the answer you're looking for? Please chat to our friendly team.
                  </p>
                  <Link href="/contact" className="inline-flex items-center justify-center px-10 py-5 text-sm font-bold uppercase tracking-widest bg-white hover:bg-zinc-200 text-black rounded-full transition-transform hover:scale-105 duration-300">
                    Contact Us
                  </Link>
                </div>
              </motion.div>
            </div>
          </GlyphPortal>
        </div>
        <Footer />
      </main>
  );
}
