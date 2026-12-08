"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, BriefcaseBusiness, CircleHelp, House, Images, Mail, PanelBottom } from "lucide-react";
import { useState } from "react";

const destinations = [
  { href: "/", label: "Home", Icon: House },
  { href: "/projects", label: "Projects", Icon: BriefcaseBusiness },
  { href: "/gallery", label: "Gallery", Icon: Images },
  { href: "/blog", label: "Blog", Icon: BookOpen },
  { href: "/faqs", label: "FAQs", Icon: CircleHelp },
  { href: "/contact", label: "Contact", Icon: Mail },
];

export function Dock() {
  const pathname = usePathname();
  const [open, setOpen] = useState(true);

  return (
    <nav
      aria-label="Dock"
      className="fixed left-1/2 z-[40] flex max-w-[calc(100%-1rem)] -translate-x-1/2 items-center gap-1 rounded-2xl border border-white/15 bg-zinc-950/90 p-1.5 text-white shadow-xl shadow-black/35 backdrop-blur-lg sm:gap-2 sm:px-2.5"
      style={{ bottom: "max(.75rem, env(safe-area-inset-bottom))" }}
    >
      <ul id="dock-shortcuts" hidden={!open} className={open ? "flex items-center gap-0.5 sm:gap-1" : ""}>
        {destinations.map(({ href, label, Icon }) => {
          const active = pathname === href || (href !== "/" && pathname.startsWith(href + "/"));
          return (
            <li key={href}>
              <Link href={href} aria-label={label} aria-current={active ? "page" : undefined}
                className={`group relative grid size-9 place-items-center rounded-xl border focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-orange-400 motion-safe:transition-transform motion-safe:hover:-translate-y-1 sm:size-11 ${active ? "border-orange-300/40 bg-orange-400/20 text-orange-200" : "border-white/10 bg-white/5 text-zinc-200 hover:bg-white/15"}`}>
                <Icon className="size-4 sm:size-[1.15rem]" aria-hidden="true" />
                <span aria-hidden="true" className="pointer-events-none absolute bottom-full mb-2 hidden whitespace-nowrap rounded-md border border-white/10 bg-zinc-900 px-2 py-1 text-xs text-white group-focus-visible:block sm:group-hover:block">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <button type="button" aria-expanded={open} aria-controls="dock-shortcuts" aria-label={open ? "Hide Dock shortcuts" : "Show Dock shortcuts"}
        onClick={() => setOpen(!open)} className="inline-flex h-9 items-center gap-1.5 rounded-xl px-2 text-xs font-medium text-zinc-300 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-orange-400 sm:h-11">
        <PanelBottom className="size-4" aria-hidden="true" /><span className={open ? "sr-only sm:not-sr-only" : ""}>Dock</span>
      </button>
    </nav>
  );
}
