import type { Metadata } from "next";

export const SITE_URL = "https://hardikyadav.vercel.app";
export const PERSON_NAME = "Hardik Yadav";
export const GITHUB_URL = "https://github.com/Fullstack-Hardik";
export const LINKEDIN_URL = "https://www.linkedin.com/in/hardik-yadav-682016301/";
export const PORTRAIT = "/hardik-yadav.webp";
export const BIO = "Hardik Yadav (हार्दिक यादव) is a full-stack web developer based in Saharanpur, Uttar Pradesh, India. He builds websites and web apps with React, Next.js, and Node.js.";

export const person = {
  "@type": "Person",
  "@id": `${SITE_URL}/about#hardik-yadav`,
  name: PERSON_NAME,
  alternateName: ["हार्दिक यादव", "Fullstack-Hardik", "HRDK"],
  url: `${SITE_URL}/about`,
  image: `${SITE_URL}${PORTRAIT}`,
  jobTitle: "Full-Stack Web Developer",
  description: BIO,
  sameAs: [GITHUB_URL, LINKEDIN_URL],
  knowsAbout: ["Website development", "React", "Next.js", "Node.js", "Express", "MongoDB"],
};

export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: new URL(path, SITE_URL).href },
    openGraph: {
      type: "website", url: path, title, description, siteName: PERSON_NAME,
      locale: "en_IN", images: [{ url: PORTRAIT, alt: "Portrait of Hardik Yadav" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [PORTRAIT] },
  };
}

export function jsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
