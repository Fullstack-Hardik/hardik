
import Link from 'next/link';
import { pageMetadata } from '@/lib/site';
import React from "react";
import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { ScrollFlyIn } from "@/components/ui/hero-section-3";
import { ColorChangeCard } from "@/components/ui/color-change-card";
import { getAllBlogs } from "@/lib/blogs";


export const metadata = pageMetadata("/blog", "Web Development & AI Blog", "Technical articles by Hardik Yadav on React, Next.js, backend development, and AI systems.");

const featuredSlugs = [
  "/blog/reverse-engineering-software-for-web-developers",
  "/blog/how-nvidia-ai-gpus-are-made-blackwell-rubin-hbm",
  "/blog/mcp-for-web-developers-tools-resources-permissions",
  "/blog/ai-inference-prefill-decode-kv-cache-explained",
];

export default async function BlogPage() {
  const blogs = getAllBlogs();
  const featured = featuredSlugs.flatMap((slug) => blogs.filter(({ metadata }) => metadata.slug === slug));

  return (
    <main className="relative min-h-screen w-full bg-black text-white">
      <Navbar zIndex={50} />

      <div className="w-full bg-black text-white pt-20">
        <ScrollFlyIn
          imageUrl="https://cdn.21st.dev/assets/mirror/f8/f807350ced7c5e2b79dd250c7de73eebcd402442c40f562e3003c95752a75b5c.webp"
          imageAlt="Top view of a private jet flying across the screen"
        >
          <div className="max-w-3xl mx-auto px-4 text-center">
            <p className="text-md font-semibold uppercase tracking-widest text-[#ff5800]">
              Technical writing by Hardik Yadav
            </p>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mt-2 drop-shadow-lg">
              Web Development &amp; AI Blog
            </h1>
          </div>
        </ScrollFlyIn>
      </div>

      <div className="w-full bg-black py-16">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <section className="mb-16" aria-labelledby="featured-articles">
            <h2 id="featured-articles" className="mb-5 text-3xl font-bold">Featured technical guides</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {featured.map(({ metadata }) => (
                <Link key={metadata.slug} href={metadata.slug} className="rounded-xl border border-white/10 bg-zinc-900/50 p-5 hover:border-orange-400">
                  <span className="mb-2 block text-sm text-orange-300">{metadata.category}</span>
                  <span className="block font-semibold">{metadata.title}</span>
                </Link>
              ))}
            </div>
          </section>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">All Articles</h2>
            <p className="text-zinc-400">Discover insights from the world of development, engineering, and AI.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
            {blogs.map((blog) => (
              <ColorChangeCard
                key={blog.metadata.slug}
                heading={blog.metadata.category}
                description={blog.metadata.title}
                imgSrc={blog.metadata.featuredImage.startsWith('http') ? blog.metadata.featuredImage : `https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop`}
                href={blog.metadata.slug}
              />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
