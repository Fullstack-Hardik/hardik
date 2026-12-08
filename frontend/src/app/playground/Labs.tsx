"use client";

import { useState } from "react";

const controlClass = "w-full rounded-lg border border-white/15 bg-zinc-950 px-3 py-2 text-sm text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-400";
const panelClass = "scroll-mt-6 overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/60 p-4 sm:p-8";
const accentButton = "rounded-full bg-orange-300 px-4 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-orange-200 focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-orange-300";

const initialFlex = { direction: "row", justify: "flex-start", align: "center", gap: 12 } as const;
const directions = ["row", "column"] as const;
const justifications = ["flex-start", "center", "space-between", "flex-end"] as const;
const alignments = ["flex-start", "center", "stretch", "flex-end"] as const;
type Flex = {
  direction: (typeof directions)[number];
  justify: (typeof justifications)[number];
  align: (typeof alignments)[number];
  gap: number;
};

export function FlexboxLab() {
  const [settings, setSettings] = useState<Flex>(initialFlex);
  const { direction, justify, align, gap } = settings;
  const code = `.container {\n  display: flex;\n  flex-direction: ${direction};\n  justify-content: ${justify};\n  align-items: ${align};\n  gap: ${gap}px;\n}`;

  return (
    <section id="flexbox" aria-labelledby="flexbox-title" className={panelClass}>
      <p className="text-xs font-semibold uppercase tracking-[.2em] text-orange-300">01 / CSS</p>
      <h2 id="flexbox-title" className="mt-2 text-3xl font-semibold tracking-tight">Flexbox Builder</h2>
      <p className="mb-6 mt-2 text-zinc-300">Switch from row to column and watch the main axis change.</p>
      <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div className="min-w-0 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block space-y-1 text-sm text-zinc-300"><span>Direction</span>
              <select className={controlClass} value={direction} onChange={(event) => setSettings({ ...settings, direction: event.target.value as Flex["direction"] })}>
                {directions.map((value) => <option key={value}>{value}</option>)}
              </select>
            </label>
            <label className="block space-y-1 text-sm text-zinc-300"><span>Justify content</span>
              <select className={controlClass} value={justify} onChange={(event) => setSettings({ ...settings, justify: event.target.value as Flex["justify"] })}>
                {justifications.map((value) => <option key={value}>{value}</option>)}
              </select>
            </label>
            <label className="block space-y-1 text-sm text-zinc-300"><span>Align items</span>
              <select className={controlClass} value={align} onChange={(event) => setSettings({ ...settings, align: event.target.value as Flex["align"] })}>
                {alignments.map((value) => <option key={value}>{value}</option>)}
              </select>
            </label>
            <label className="block space-y-2 text-sm text-zinc-300"><span>Gap: {gap}px</span>
              <input className="block h-6 w-full accent-orange-300" type="range" min="0" max="24" value={gap} onChange={(event) => setSettings({ ...settings, gap: Number(event.target.value) })} />
            </label>
          </div>
          <pre className="max-w-full overflow-x-auto rounded-xl border border-white/10 bg-black/65 p-4 text-xs leading-relaxed text-orange-100" aria-label="Generated CSS"><code>{code}</code></pre>
          <button type="button" className={accentButton} onClick={() => setSettings(initialFlex)}>Reset layout</button>
        </div>
        <div className="min-w-0">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-300">Live preview</p>
          <div aria-label="Flexbox preview" className="flex h-64 min-w-0 overflow-hidden rounded-xl border border-dashed border-orange-300/40 bg-black/50 p-2 sm:p-4"
            style={{ flexDirection: direction, justifyContent: justify, alignItems: align, gap }}>
            {[1, 2, 3].map((number) => <span key={number} className="grid min-h-10 min-w-0 max-w-full place-items-center rounded-lg border border-orange-300/35 bg-orange-300/15 px-3 text-sm font-semibold text-orange-100 sm:px-5">{number}</span>)}
          </div>
          <p className="mt-3 text-sm text-zinc-300">Main axis: <strong className="text-orange-200">{direction === "row" ? "horizontal" : "vertical"}</strong>. Justify works along that axis; align works across it.</p>
        </div>
      </div>
    </section>
  );
}

const endpoints = ["/api/notes", "/api/notes/1", "/api/notes/99"] as const;
type Method = "GET" | "POST";
type Endpoint = (typeof endpoints)[number];

function simulate(method: Method, endpoint: Endpoint, title: string) {
  if (endpoint === "/api/notes/99") return { status: 404, label: "Not Found", body: { error: "No note has ID 99." } };
  if (method === "POST") {
    if (endpoint === "/api/notes/1") return { status: 405, label: "Method Not Allowed", body: { error: "Use GET for an individual note." } };
    if (!title.trim()) return { status: 400, label: "Bad Request", body: { error: "A title is required." } };
    return { status: 201, label: "Created", body: { id: 2, title: title.trim() } };
  }
  const note = { id: 1, title: "Practice CSS" };
  return { status: 200, label: "OK", body: endpoint === "/api/notes" ? [note] : note };
}

export function RequestLab() {
  const [method, setMethod] = useState<Method>("GET");
  const [endpoint, setEndpoint] = useState<Endpoint>("/api/notes");
  const [title, setTitle] = useState("Learn HTTP");
  const [result, setResult] = useState<{ request: string; response: ReturnType<typeof simulate> } | null>(null);

  return (
    <section id="http" aria-labelledby="http-title" className={panelClass}>
      <p className="text-xs font-semibold uppercase tracking-[.2em] text-orange-300">02 / Backend basics</p>
      <h2 id="http-title" className="mt-2 text-3xl font-semibold tracking-tight">HTTP Request Lab</h2>
      <p className="mb-6 mt-2 text-zinc-300">Pick a method and route, then see the status code and JSON response. It’s a simulation: there’s no network request or saved data.</p>
      <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <form className="min-w-0 space-y-4" onSubmit={(event) => { event.preventDefault(); setResult({ request: `${method} ${endpoint}`, response: simulate(method, endpoint, title) }); }}>
          <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <label className="block space-y-1 text-sm text-zinc-300"><span>Method</span>
              <select className={controlClass} value={method} onChange={(event) => setMethod(event.target.value as Method)}><option>GET</option><option>POST</option></select>
            </label>
            <label className="block space-y-1 text-sm text-zinc-300"><span>Route</span>
              <select className={controlClass} value={endpoint} onChange={(event) => setEndpoint(event.target.value as Endpoint)}>
                {endpoints.map((value) => <option key={value}>{value}</option>)}
              </select>
            </label>
          </div>
          {method === "POST" && <label className="block space-y-1 text-sm text-zinc-300"><span>Note title</span>
            <input className={controlClass} value={title} maxLength={80} onChange={(event) => setTitle(event.target.value)} />
          </label>}
          <button type="submit" className={accentButton}>Send simulated request</button>
          <p className="text-sm text-zinc-300">Try GET on <code>/api/notes/99</code> for a 404, or POST to <code>/api/notes</code> with a title to get 201 Created.</p>
        </form>
        <div className="min-w-0 rounded-xl border border-white/10 bg-black/65 p-4" aria-live="polite" aria-atomic="true">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-300">Response</p>
          {result ? <>
            <p className="break-all font-mono text-xs text-zinc-400">{result.request}</p>
            <p className="mb-3 mt-2 font-semibold text-orange-200">{result.response.status} {result.response.label}</p>
            <pre className="max-w-full overflow-x-auto text-xs leading-relaxed text-zinc-100"><code>{JSON.stringify(result.response.body, null, 2)}</code></pre>
          </> : <p className="text-sm text-zinc-400">Send a request to see the result.</p>}
        </div>
      </div>
    </section>
  );
}
