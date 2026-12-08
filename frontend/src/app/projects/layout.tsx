import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/projects", "Website & Full-Stack Projects", "Explore websites and applications by Hardik Yadav, including the HRDKPen code editor, VertexCRM, and client projects.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
