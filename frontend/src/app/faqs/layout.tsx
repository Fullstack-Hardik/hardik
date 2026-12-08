import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/faqs", "FAQs: Website Development, SEO & Working Together", "Answers from Hardik Yadav about website development, cost and timelines, hosting, technical SEO, and getting in touch.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
