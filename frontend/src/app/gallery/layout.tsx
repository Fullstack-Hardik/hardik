import { pageMetadata, SITE_URL } from "@/lib/site";

const cover = { url: `${SITE_URL}/gallery/open-sky-portrait.webp`, alt: "Hardik Yadav outdoors beneath a blue sky" };
const base = pageMetadata("/gallery", "Photo Gallery", "Browse portraits, event photos, and everyday moments in Hardik Yadav’s photo gallery.");

export const metadata = {
  ...base,
  openGraph: { ...base.openGraph, images: [cover] },
  twitter: { ...base.twitter, images: [cover] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
