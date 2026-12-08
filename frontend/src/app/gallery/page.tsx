"use client";

import React from "react";
import { Footer } from "@/components/ui/Footer";
import { Skiper30 } from "@/components/ui/parallax-gallery";
import { Skiper47 } from "@/components/ui/carousel-gallery";
import { Skiper17 } from "@/components/ui/sticky-cards";
import Navbar from "@/components/ui/Navbar";


export default function GalleryPage() {


  return (
    <main className="relative min-h-screen w-full bg-black text-white">
      
      <Navbar zIndex={50} />

      {/* Parallax Gallery */}
      <Skiper30 />

      {/* Carousel Gallery */}
      <Skiper47 />

      {/* Sticky Cards Gallery */}
      <Skiper17 />

      {/* Footer Section */}
      <Footer />
    </main>
  );
}
