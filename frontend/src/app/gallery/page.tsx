import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import PhotoGallery from "@/components/gallery/PhotoGallery";

const codingPhotos = [
  { src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop", alt: "Code displayed on a computer screen" },
  { src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop", alt: "Laptop with code on a desk" },
];

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-[#080808] text-white">
      <Navbar />
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-32 sm:px-8 md:pt-44 lg:px-12">
        <header className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-7 md:mb-14">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[.26em] text-orange-400">Hardik Yadav / Photo journal</p>
            <h1 className="text-5xl font-semibold leading-none tracking-tight sm:text-7xl">Photo Gallery</h1>
            <p className="mt-4 text-base text-zinc-300 sm:text-lg">A few moments away from the keyboard.</p>
          </div>
          <span className="hidden text-xs uppercase tracking-widest text-zinc-400 sm:block">Portraits &amp; everyday moments</span>
        </header>
        <PhotoGallery />
        <section className="mt-16 border-t border-white/10 pt-8" aria-labelledby="coding-gallery">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 id="coding-gallery" className="text-xl font-semibold text-zinc-200">Coding &amp; workspace</h2>
            <Link href="/projects" className="text-sm text-orange-300 underline underline-offset-4">View my projects</Link>
          </div>
          <div className="grid max-w-xl grid-cols-2 gap-3 sm:gap-5">
            {codingPhotos.map(({ src, alt }) => (
              <div key={src} className="relative aspect-[3/2] overflow-hidden rounded-xl border border-white/10 bg-zinc-900">
                <Image src={src} alt={alt} fill sizes="(min-width: 640px) 280px, 46vw" className="object-cover" />
              </div>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
