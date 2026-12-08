import type { MetadataRoute } from "next";
import { getAllBlogs } from "@/lib/blogs";
import { PORTRAIT, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const mainPages = ["/", "/about", "/projects", "/gallery", "/blog", "/space", "/playground", "/faqs", "/contact"].map((path) => ({
    url: new URL(path, SITE_URL).href,
    ...(path === "/about" ? { images: [new URL(PORTRAIT, SITE_URL).href] } : {}),
  }));
  return [...mainPages, ...getAllBlogs().map(({ metadata }) => ({ url: new URL(metadata.slug, SITE_URL).href }))];
}
