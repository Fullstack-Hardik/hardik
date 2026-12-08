"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";

const photos = [
  { id: "outdoor-selfie", title: "Outdoors", alt: "Two people posing outdoors in black and cream jackets" },
  { id: "event-hall", title: "At the event hall", alt: "Two men posing for a selfie beneath warm ceiling lights" },
  { id: "open-sky-portrait", title: "Open sky", alt: "Hardik Yadav standing by a railing beneath a blue sky" },
  { id: "festive-portrait", title: "Festive evening", alt: "Hardik Yadav in a tan jacket beside red fabric and string lights" },
  { id: "sunlight-portrait", title: "In the sunlight", alt: "Close-up portrait of Hardik Yadav in a checked shirt outdoors" },
  { id: "mirror-portrait", title: "Mirror portrait", alt: "Hardik Yadav taking a mirror selfie in a light jacket" },
  { id: "indoor-selfie", title: "Indoor selfie", alt: "Two men in black and blue jackets taking an indoor selfie" },
  { id: "evening-selfie", title: "Evening break", alt: "Two men holding small cups at an evening event" },
  { id: "evening-lights-closeup", title: "Under the lights", alt: "Hardik Yadav in a blue checked shirt with colorful lights behind him" },
  { id: "evening-lights-portrait", title: "After dark", alt: "Hardik Yadav standing with folded arms under festive lights" },
];

const photoUrl = (id: string) => `/gallery/${id}.webp`;
const controlStyle = "inline-flex size-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-400";

export default function PhotoGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const selected = active === null ? null : photos[active];

  function open(index: number, button: HTMLButtonElement) {
    trigger.current = button;
    setActive(index);
    dialog.current?.showModal();
  }

  function move(by: number) {
    setActive((index) => index === null ? null : (index + by + photos.length) % photos.length);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12 lg:gap-5" aria-label="Gallery photos">
        {photos.map(({ id, title, alt }, index) => {
          const wide = index < 2;
          return (
            <li key={id} className={index === 0 ? "col-span-2 lg:col-span-7" : index === 1 ? "col-span-2 lg:col-span-5" : "col-span-1 lg:col-span-3"}>
              <button
                type="button"
                aria-label={`View photo: ${title}`}
                aria-haspopup="dialog"
                onClick={(event) => open(index, event.currentTarget)}
                className="group block w-full overflow-hidden rounded-xl border border-white/10 bg-[#111012] text-left hover:border-orange-400/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400"
              >
                <span className={`relative isolate block overflow-hidden ${wide ? "aspect-[4/3] lg:aspect-auto lg:h-[clamp(18rem,31vw,25rem)]" : "aspect-[3/4]"}`}>
                  <Image
                    src={photoUrl(id)}
                    alt={alt}
                    fill
                    sizes={wide ? "(min-width: 1280px) 690px, (min-width: 1024px) 55vw, 94vw" : "(min-width: 1280px) 280px, (min-width: 1024px) 23vw, 46vw"}
                    loading={index === 0 ? "eager" : "lazy"}
                    className="object-cover object-[50%_42%] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"
                  />
                  <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/90 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-white sm:p-4">
                    <span>
                      <span aria-hidden="true" className="mb-1 block text-[.65rem] tracking-[.24em] text-orange-200">{String(index + 1).padStart(2, "0")}</span>
                      <span className={wide ? "text-xl font-semibold sm:text-2xl" : "text-sm font-medium"}>{title}</span>
                    </span>
                    <span className="rounded-full border border-white/25 bg-black/30 p-2 group-hover:bg-black/70" aria-hidden="true"><Maximize2 className="size-3.5" /></span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onKeyDown={onKeyDown}
        onClose={() => { setActive(null); trigger.current?.focus({ preventScroll: true }); }}
        className="m-auto w-[min(94vw,64rem)] max-w-none overflow-hidden rounded-2xl border border-white/15 bg-[#111] p-0 text-white backdrop:bg-black/90"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
          <p className="text-sm font-medium text-zinc-300" aria-live="polite">
            {selected && active !== null ? `${selected.title} · ${active + 1} of ${photos.length}` : "Photo viewer"}
          </p>
          <button type="button" aria-label="Close photo" onClick={() => dialog.current?.close()} className={controlStyle} autoFocus><X className="size-5" aria-hidden="true" /></button>
        </div>
        {selected && (
          <div className="relative h-[min(66dvh,720px)] bg-black">
            <Image key={selected.id} src={photoUrl(selected.id)} alt={selected.alt} fill sizes="(min-width: 1100px) 1024px, 94vw" className="object-contain" />
          </div>
        )}
        <div className="flex justify-between border-t border-white/10 px-4 py-2">
          <button type="button" aria-label="Previous photo" onClick={() => move(-1)} className={controlStyle}><ArrowLeft className="size-5" aria-hidden="true" /></button>
          <button type="button" aria-label="Next photo" onClick={() => move(1)} className={controlStyle}><ArrowRight className="size-5" aria-hidden="true" /></button>
        </div>
      </dialog>
    </>
  );
}
