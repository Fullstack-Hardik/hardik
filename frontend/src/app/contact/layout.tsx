import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/contact", "Contact for Website Development", "Contact Hardik Yadav about website development, full-stack applications, or technical collaborations.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
