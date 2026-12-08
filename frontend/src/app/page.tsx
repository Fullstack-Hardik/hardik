"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import LogoLoop from "@/components/ui/LogoLoop";
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiPython, SiNodedotjs, SiFigma, SiGooglecloud, SiFirebase } from "react-icons/si";

import { HorizontalFeatureReveal } from "@/components/ui/horizontal-feature-reveal";
const MagicBento = dynamic(() => import("@/components/ui/MagicBento"));
const FlowArt = dynamic(() => import("@/components/ui/story-scroll"));
const FlowSection = dynamic(() => import("@/components/ui/story-scroll").then(mod => mod.FlowSection));
const Footer = dynamic(() => import("@/components/ui/Footer").then(mod => mod.Footer));
import Navbar from "@/components/ui/Navbar";
import { TypingDemo } from "@/components/ui/TypingDemo";


const storyCards = [
  {
    chapter: "01 / About me",
    title: "Beyond the Code",
    icon: "beyond-code",
    background: "#18181b",
    foreground: "#fafafa",
    intro: "I’m Hardik, a full-stack developer based in Saharanpur. I build websites and software that make practical tasks easier, from finding information on a business website to managing work in a dashboard.",
    notes: [
      { title: "Start with the user", copy: "I map the steps a visitor needs to take before designing the page or choosing the tools." },
      { title: "Build for real conditions", copy: "I check mobile screens, slow connections, empty states, and what happens when something fails." },
    ],
  },
  {
    chapter: "02 / My skills",
    title: "Full-Stack Mastery",
    icon: "stack-mastery",
    background: "#fd5200",
    foreground: "#231009",
    intro: "From the first tap to the database write, I connect the pieces that make a web app work.",
    notes: [
      { title: "Frontend", copy: "React, Next.js, and Tailwind CSS for pages that adapt to different screens and remain easy to navigate." },
      { title: "Backend and data", copy: "Node.js, Express, and MongoDB for APIs, validation, and data that stays organized." },
      { title: "AI-assisted workflows", copy: "Add AI where it saves a real step, with clear inputs, reviewable outputs, and a way to recover if the result is wrong." },
    ],
  },
  {
    chapter: "03 / Design principles",
    title: "Words to Live By",
    icon: "good-quotes",
    background: "#fff",
    foreground: "#18181b",
    intro: "A good design makes the next step obvious. Good code makes the next change easy.",
    notes: [
      { title: "Keep it simple", copy: "Use the clearest solution that works. If the interface needs a long explanation, simplify the flow first." },
      { title: "Solve the problem first", copy: "Describe the expected outcome in one sentence. The right feature is easier to spot once the goal is clear." },
    ],
  },
  {
    chapter: "04 / How I work",
    title: "Think. Plan. Execute.",
    icon: "working-tips",
    background: "#2563eb",
    foreground: "#fff",
    intro: "I work in small releases so that progress is visible and problems stay manageable.",
    notes: [
      { title: "Think", copy: "Write down the goal, the people using the feature, and what a successful result looks like." },
      { title: "Plan", copy: "Sketch the main screens and follow one request from the interface to the data and back." },
      { title: "Execute", copy: "Build one complete path, test it on a phone and a desktop, then iterate on what users actually need." },
    ],
  },
] as const;

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    function sync() {
      if (!video) return;
      if (preference.matches || !visible || document.hidden) video.pause();
      else void video.play().catch(() => { /* Poster remains visible when autoplay is unavailable. */ });
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: 0.1 });
    observer.observe(video);
    preference.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const techLogos = [
    { node: <SiReact className="text-zinc-500 hover:text-[#61DAFB] transition-colors text-3xl" />, title: "React" },
    { node: <SiNextdotjs className="text-zinc-500 hover:text-white transition-colors text-3xl" />, title: "Next.js" },
    { node: <SiTypescript className="text-zinc-500 hover:text-[#3178C6] transition-colors text-3xl" />, title: "TypeScript" },
    { node: <SiTailwindcss className="text-zinc-500 hover:text-[#06B6D4] transition-colors text-3xl" />, title: "Tailwind CSS" },
    { node: <SiPython className="text-zinc-500 hover:text-[#3776AB] transition-colors text-3xl" />, title: "Python" },
    { node: <SiNodedotjs className="text-zinc-500 hover:text-[#339933] transition-colors text-3xl" />, title: "Node.js" },
    { node: <SiFigma className="text-zinc-500 hover:text-[#F24E1E] transition-colors text-3xl" />, title: "Figma" },
    { node: <SiGooglecloud className="text-zinc-500 hover:text-[#4285F4] transition-colors text-3xl" />, title: "Google Cloud" },
    { node: <SiFirebase className="text-zinc-500 hover:text-[#FFCA28] transition-colors text-3xl" />, title: "Firebase" },
  ];

  return (
    <main className="relative min-h-screen w-full bg-black text-white">
      
      {/* Hero Section */}
      <section className="relative w-full h-[100svh] min-h-[600px] flex flex-col items-center justify-center overflow-hidden">
        <video 
          ref={videoRef}
          className="absolute inset-0 z-0 w-full h-full object-cover pointer-events-none opacity-40" 
          muted 
          loop 
          playsInline 
          disablePictureInPicture 
          aria-hidden="true"
          preload="none"
          poster="/hardik-yadav-poster.webp"
          style={{ backgroundColor: '#050505' }}
        >
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260808_064556_051587f1-74a1-4336-8c05-4dde3594ed05.mp4" type="video/mp4" />
        </video>
        
        <div className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-b from-transparent via-black/20 to-black" />

        <Navbar zIndex={20} />

        <div className="relative z-10 flex flex-col items-start w-full px-6 lg:px-24 xl:px-32">
          <h1 className="flex flex-col font-semibold tracking-tighter text-6xl md:text-7xl lg:text-[5.5rem] leading-[1.1] mb-6 drop-shadow-xl text-white">
            <span>Hardik Yadav.</span>
            <span className="text-zinc-300 text-5xl md:text-6xl lg:text-[4rem] mt-2">Full-Stack & AI Builder.</span>
          </h1>
          <p className="text-zinc-300 font-light text-lg md:text-xl max-w-2xl mb-10 drop-shadow-lg">
            I’m Hardik Yadav (<span lang="hi">हार्दिक यादव</span>), a full-stack web developer in Saharanpur, India. I build websites, business dashboards, and AI-assisted web apps with React, Next.js, and Node.js.
          </p>
          <Link href="/projects" className="h-12 px-8 rounded-lg bg-white text-black font-semibold shadow-xl flex items-center gap-4 hover:bg-zinc-200 transition-colors group">
            View My Work
            <div className="w-8 h-8 rounded-md bg-black flex items-center justify-center transform group-hover:translate-x-1 transition-transform">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 7H11M11 7L7 3M11 7L7 11" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </Link>
        </div>

        {/* Tech Stack Marquee Banner */}
        <div className="absolute bottom-0 left-0 w-full z-20 bg-black/40 backdrop-blur-md border-y border-white/5 py-4 md:py-6 flex items-center shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
          
          <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black pointer-events-none z-10" />

          <div className="w-full relative z-0">
            <LogoLoop
              logos={techLogos}
              speed={30}
              direction="left"
              logoHeight={32}
              gap={100}
              ariaLabel="Technology partners"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <HorizontalFeatureReveal />

      {/* Skills Section */}
      <MagicBento 
        textAutoHide={false}
        enableStars={true}
        enableSpotlight={true}
        enableBorderGlow={true}
        enableTilt={true}
        enableMagnetism={true}
        clickEffect={true}
      />

      {/* Code Screen & Keyboard Section */}
      <section className="w-full py-12 flex flex-col items-center justify-center bg-black border-t border-white/5 relative z-10">
        <div className="text-center mb-8 px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Command the Code</h2>
          <p className="text-zinc-400 max-w-xl mx-auto">An interactive demonstration of full-stack expertise.</p>
        </div>
        <TypingDemo />
      </section>
      <FlowArt aria-label="How I build">
        {storyCards.map((card) => (
          <FlowSection key={card.icon} aria-label={card.title} style={{ backgroundColor: card.background, color: card.foreground }}>
            <div className="flex items-start justify-between gap-4 border-b border-current/20 pb-4 sm:pb-6">
              <p className="pt-2 text-xs font-bold uppercase tracking-[0.18em]">{card.chapter}</p>
              <Image
                src={`/story-icons/${card.icon}.png`}
                width={128}
                height={128}
                alt=""
                unoptimized
                className="size-14 shrink-0 sm:size-20 lg:size-24"
              />
            </div>
            <div className="space-y-4 lg:space-y-6">
              <h2 className="max-w-[12ch] text-pretty text-[clamp(2.25rem,7vw,7rem)] font-bold uppercase leading-[0.95] tracking-tight">
                {card.title}
              </h2>
              <p className="max-w-[56ch] text-pretty text-base leading-relaxed opacity-90 sm:text-lg lg:text-2xl">{card.intro}</p>
            </div>
            <ul className={`grid gap-3 sm:grid-cols-2 sm:gap-4 ${card.notes.length === 3 ? "lg:grid-cols-3" : ""}`}>
              {card.notes.map((note) => (
                <li key={note.title} className="rounded-xl border border-current/25 p-3.5 sm:p-5">
                  <h3 className="mb-1 text-xs font-bold uppercase tracking-wider sm:text-sm">{note.title}</h3>
                  <p className="text-sm leading-relaxed opacity-90 sm:text-base">{note.copy}</p>
                </li>
              ))}
            </ul>
          </FlowSection>
        ))}
      </FlowArt>

      {/* Footer Section */}
      <Footer />

    </main>
  );
}
