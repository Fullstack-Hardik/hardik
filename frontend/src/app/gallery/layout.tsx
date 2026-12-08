import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/gallery", "Portfolio Gallery", "Browse the project and design gallery on Hardik Yadav’s web development portfolio.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
