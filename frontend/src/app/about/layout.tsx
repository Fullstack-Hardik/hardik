import { pageMetadata, jsonLd, person, SITE_URL } from "@/lib/site";

export const metadata = pageMetadata("/about", "Who Is Hardik Yadav? Full-Stack Web Developer", "Meet Hardik Yadav (हार्दिक यादव), a web developer in Saharanpur, India. See his projects, GitHub profile, and technical writing.");

export default function Layout({ children }: { children: React.ReactNode }) {
  const profile = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/about#profile`,
    url: `${SITE_URL}/about`,
    mainEntity: person,
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(profile) }} />{children}</>;
}
