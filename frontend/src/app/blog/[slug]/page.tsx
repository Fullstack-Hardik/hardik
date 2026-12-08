import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { jsonLd, pageMetadata, person, PERSON_NAME, SITE_URL } from "@/lib/site";
import ReactMarkdown from "react-markdown";
import { getBlogBySlug, getAllBlogs } from "@/lib/blogs";
import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import type { Metadata } from 'next';


export async function generateStaticParams() {
  const blogs = getAllBlogs();
  return blogs.map((blog) => ({
    slug: blog.metadata.slug.replace(/^\/blog\//, ''),
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const blog = getBlogBySlug(`/blog/${resolvedParams.slug}`);
  
  if (!blog) {
    return {
      title: 'Post Not Found',
    };
  }

  const title = (blog.metadata.metaTitle || blog.metadata.title).replace(/\s*\|\s*Hardik Yadav$/i, "");
  const metadata = pageMetadata(blog.metadata.slug, title, blog.metadata.metaDescription);
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "article", authors: [person.url] } };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const blog = getBlogBySlug(`/blog/${resolvedParams.slug}`);

  if (!blog) {
    notFound();
  }

  const url = new URL(blog.metadata.slug, SITE_URL).href;
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    url,
    mainEntityOfPage: url,
    headline: blog.metadata.title,
    description: blog.metadata.metaDescription,
    articleSection: blog.metadata.category,
    inLanguage: "en",
    author: { "@type": "Person", "@id": person["@id"], name: PERSON_NAME, url: person.url },
  };
  const related = getAllBlogs().filter((entry) => entry.metadata.slug !== blog.metadata.slug && entry.metadata.category === blog.metadata.category).slice(0, 3);

  return (
    <main className="relative min-h-screen w-full bg-black text-white">
      <Navbar zIndex={50} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      
      <article className="max-w-4xl mx-auto px-6 pt-32 pb-24 md:pt-40 md:pb-32">
        <header className="mb-12 text-center">
          <p className="text-[#ff5800] uppercase tracking-widest text-sm font-bold mb-4">{blog.metadata.category}</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">{blog.metadata.title}</h1>
          <div className="flex items-center justify-center gap-4 text-zinc-400">
            <Link className="underline underline-offset-4 hover:text-white" href="/about">By {blog.metadata.author}</Link>
            <span>•</span>
            <span>{blog.metadata.tags}</span>
          </div>
        </header>

        {blog.metadata.featuredImage && (
          <div className="w-full h-[40vh] md:h-[60vh] rounded-2xl overflow-hidden mb-12 relative">
            <Image
              src={blog.metadata.featuredImage.startsWith("https://images.unsplash.com/") ? blog.metadata.featuredImage : "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop"}
              alt="" fill sizes="(min-width: 896px) 848px, 100vw" className="object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
        )}

        <div className="prose prose-invert prose-orange max-w-none prose-headings:font-bold prose-a:text-[#ff5800] hover:prose-a:text-orange-400 prose-img:rounded-xl">
          <ReactMarkdown>{blog.content}</ReactMarkdown>
        </div>
        <aside className="mt-12 space-y-4 border-t border-white/10 pt-8">
          <h2 className="text-xl font-semibold">Keep reading</h2>
          {related.length > 0 && <ul className="space-y-2">{related.map(({ metadata }) => (
            <li key={metadata.slug}><Link className="text-orange-300 underline" href={metadata.slug}>{metadata.title}</Link></li>
          ))}</ul>}
          <Link href="/blog" className="inline-block text-orange-300 underline">Browse all technical articles</Link>
        </aside>
      </article>

      <Footer />
    </main>
  );
}
