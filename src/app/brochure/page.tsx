import type { Metadata } from "next";
import type { ReactNode } from "react";
import { field, site } from "@/config/site";
import { flow, modules, platform, stats, updates } from "@/config/content";
import { Icon } from "@/components/Icons";

/**
 * The printable brochure (A4). Not a page for visitors: `npm run brochure`
 * prints it to public/brochure/NexaLink-ERP-Brochure.pdf with Microsoft Edge.
 * It reads the same content as the website, so the two never disagree.
 */
export const metadata: Metadata = {
  title: "Brochure",
  robots: { index: false, follow: false },
};

const EDITION = new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" });

function Page({ children, dark = false, n }: { children: ReactNode; dark?: boolean; n?: number }) {
  return (
    <section className={`brochure-page relative flex flex-col overflow-hidden ${dark ? "bg-ink text-white" : "bg-paper text-ink"}`}>
      {children}
      {n !== undefined && (
        <div className={`absolute bottom-[10mm] left-[16mm] right-[16mm] flex items-center justify-between font-mono text-[8pt] ${dark ? "text-white/40" : "text-ink/40"}`}>
          <span>NexaLink ERP · {site.company}</span>
          <span>{String(n).padStart(2, "0")}</span>
        </div>
      )}
    </section>
  );
}

function Label({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <div className={`font-mono text-[8pt] uppercase tracking-[0.2em] ${dark ? "text-signal-400" : "text-signal-600"}`}>{children}</div>;
}

export default function BrochurePage() {
  const contact = [
    ["E-mail", field(site.contact.email)],
    ["Phone", field(site.contact.phone)],
    ["Office", field(site.contact.address)],
    ["Web", field(site.contact.website)],
  ].filter(([, f]) => !(f as { pending: boolean }).pending) as [string, { value: string }][];

  return (
    <div className="brochure">
      <style>{`
        @page { size: A4; margin: 0; }
        html, body { background: #6b6b6b; }
        .brochure { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        .brochure-page { width: 210mm; height: 297mm; margin: 0 auto 12mm; page-break-after: always; break-after: page; }
        .brochure-page:last-child { page-break-after: auto; break-after: auto; }
        @media print { html, body { background: none; } .brochure-page { margin: 0; } }
      `}</style>

      {/* 1 - cover */}
      <Page dark>
        <div className="blueprint absolute inset-0 opacity-80" />
        <div className="absolute -right-[40mm] -top-[40mm] h-[150mm] w-[150mm] rounded-full bg-signal-500/40 blur-[60px]" />
        <div className="absolute -bottom-[50mm] -left-[30mm] h-[130mm] w-[130mm] rounded-full bg-cobalt-500/30 blur-[60px]" />
        <div className="relative flex h-full flex-col px-[16mm] py-[18mm]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="grid h-[11mm] w-[11mm] place-items-center rounded-[3mm] bg-signal-500">
                <svg viewBox="0 0 24 24" className="h-[6mm] w-[6mm] text-white" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
                  <path d="M5 6h9a4 4 0 0 1 0 8H8a4 4 0 0 0 0 8h11" />
                </svg>
              </span>
              <span className="font-mono text-[9pt] uppercase tracking-[0.25em] text-white/70">{site.company}</span>
            </div>
            <span className="font-mono text-[9pt] text-white/50">Brochure · {EDITION}</span>
          </div>

          <div className="mt-auto">
            <Label dark>Manufacturing ERP</Label>
            <h1 className="mt-4 font-display text-[64pt] font-semibold leading-[0.95] tracking-tight">
              NexaLink<span className="text-signal-500">.</span>
            </h1>
            <p className="mt-5 max-w-[150mm] font-display text-[22pt] font-medium leading-tight">One system for the whole factory.</p>
            <p className="mt-6 max-w-[140mm] text-[11pt] leading-relaxed text-white/70">{site.description}</p>
          </div>

          <div className="mt-[14mm] flex flex-wrap gap-[2mm]">
            {flow.map((f) => (
              <span key={f.step} className="rounded-full border border-white/20 px-[3mm] py-[1.2mm] text-[8pt] text-white/75">
                {f.step}
              </span>
            ))}
          </div>
        </div>
      </Page>

      {/* 2 - the connected flow */}
      <Page n={2}>
        <div className="px-[16mm] pt-[18mm]">
          <Label>One record, every department</Label>
          <h2 className="mt-3 font-display text-[30pt] font-semibold leading-[1.02] tracking-tight">
            Enquiry to ledger, <span className="text-signal-500">without typing it twice.</span>
          </h2>
          <p className="mt-4 max-w-[160mm] text-[10.5pt] leading-relaxed text-ink/65">
            Follow one order through the factory. Each department picks up exactly where the last one stopped - same record, same numbers, every document produced on the way.
          </p>

          <div className="mt-[8mm] grid grid-cols-4 gap-[3mm]">
            {stats.map((s) => (
              <div key={s.label} className="rounded-[3mm] bg-ink px-[4mm] py-[4mm] text-white">
                <div className="font-display text-[24pt] font-semibold leading-none">
                  {s.value}
                  {s.suffix}
                </div>
                <div className="mt-[1.5mm] text-[8pt] leading-snug text-white/60">{s.label}</div>
              </div>
            ))}
          </div>

          <ol className="relative mt-[9mm] grid grid-cols-2 gap-x-[8mm] gap-y-[4.2mm]">
            {flow.map((f, i) => (
              <li key={f.step} className="flex gap-[3mm]">
                <span className="grid h-[8mm] w-[8mm] shrink-0 place-items-center rounded-full border-[1.5px] border-signal-500 font-mono text-[8pt] font-semibold text-signal-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <div className="flex items-baseline gap-[2mm]">
                    <span className="font-display text-[11pt] font-semibold">{f.step}</span>
                    <span className="font-mono text-[7.5pt] text-signal-600">{f.doc}</span>
                  </div>
                  <div className="font-mono text-[6.5pt] uppercase tracking-[0.15em] text-ink/45">{f.module}</div>
                  <div className="mt-[0.5mm] text-[9pt] leading-snug text-ink/65">{f.detail}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Page>

      {/* 3, 4 - modules */}
      {[0, 1].map((half) => (
        <Page key={half} n={3 + half}>
          <div className="px-[16mm] pt-[18mm]">
            <Label>Modules {half === 0 ? "· 1 of 2" : "· 2 of 2"}</Label>
            <h2 className="mt-3 font-display text-[28pt] font-semibold leading-[1.02] tracking-tight">
              {half === 0 ? (
                <>
                  Ten departments. <span className="text-signal-500">One login.</span>
                </>
              ) : (
                <>
                  Built for the work, <span className="text-signal-500">not around it.</span>
                </>
              )}
            </h2>
            <div className="mt-[8mm] space-y-[4.5mm]">
              {modules.slice(half * 5, half * 5 + 5).map((m, k) => (
                <div key={m.key} className="grid grid-cols-[46mm_1fr] gap-[6mm] rounded-[3mm] border border-paper-line bg-white px-[5mm] py-[4.5mm]">
                  <div>
                    <div className="flex items-center gap-[2.5mm]">
                      <span className="grid h-[8mm] w-[8mm] place-items-center rounded-[2mm] bg-ink text-white">
                        <Icon name={m.icon} className="h-[4.2mm] w-[4.2mm]" />
                      </span>
                      <span className="font-mono text-[8pt] text-signal-600">{String(half * 5 + k + 1).padStart(2, "0")}</span>
                    </div>
                    <div className="mt-[2.5mm] font-display text-[13pt] font-semibold leading-tight">{m.name}</div>
                    <div className="mt-[1mm] text-[8.5pt] leading-snug text-ink/55">{m.tagline}</div>
                  </div>
                  <ul className="space-y-[1.6mm] self-center">
                    {m.points.map((p) => (
                      <li key={p} className="flex gap-[2.5mm] text-[9.5pt] leading-snug text-ink/80">
                        <span className="mt-[1.8mm] h-[1.6mm] w-[1.6mm] shrink-0 rounded-full bg-signal-500" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Page>
      ))}

      {/* 5 - what's new + platform */}
      <Page n={5}>
        <div className="px-[16mm] pt-[18mm]">
          <Label>What&apos;s new</Label>
          <h2 className="mt-3 font-display text-[26pt] font-semibold leading-[1.02] tracking-tight">
            Shipped this season<span className="text-signal-500">.</span>
          </h2>
          <div className="mt-[6mm] grid grid-cols-2 gap-[3mm]">
            {updates.slice(0, 8).map((u) => (
              <div key={u.title} className="rounded-[2.5mm] border border-paper-line bg-white px-[4mm] py-[3mm]">
                <div className="flex items-center justify-between font-mono text-[7pt] uppercase tracking-[0.15em] text-ink/45">
                  <span>{u.area}</span>
                  <span>{u.date}</span>
                </div>
                <div className="mt-[1.2mm] font-display text-[10.5pt] font-semibold leading-tight">{u.title}</div>
                <div className="mt-[0.8mm] text-[8.3pt] leading-snug text-ink/60">{u.body}</div>
              </div>
            ))}
          </div>

          <div className="mt-[9mm]">
            <Label>Platform</Label>
            <div className="mt-[4mm] grid grid-cols-3 gap-[3mm]">
              {platform.map((p) => (
                <div key={p.title} className="rounded-[2.5mm] bg-ink px-[4mm] py-[4mm] text-white">
                  <span className="grid h-[7mm] w-[7mm] place-items-center rounded-[2mm] bg-signal-500">
                    <Icon name={p.icon} className="h-[3.8mm] w-[3.8mm]" />
                  </span>
                  <div className="mt-[2.5mm] font-display text-[10.5pt] font-semibold">{p.title}</div>
                  <div className="mt-[1mm] text-[8pt] leading-snug text-white/60">{p.body}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Page>

      {/* 6 - back cover */}
      <Page dark>
        <div className="blueprint absolute inset-0 opacity-70" />
        <div className="absolute -left-[50mm] top-[30mm] h-[160mm] w-[160mm] rounded-full bg-signal-500/30 blur-[70px]" />
        <div className="relative flex h-full flex-col px-[16mm] py-[18mm]">
          <Label dark>About {site.founder.name}</Label>
          <p className="mt-4 max-w-[160mm] font-display text-[20pt] font-medium leading-snug">{site.founder.blurb}</p>

          <div className="mt-auto">
            <h2 className="font-display text-[40pt] font-semibold leading-[0.98] tracking-tight">
              See it run on <span className="text-signal-500">your</span> factory.
            </h2>
            <p className="mt-4 max-w-[150mm] text-[11pt] leading-relaxed text-white/65">
              Ask for a walkthrough on your own products and processes, pricing, and a plan to move your teams across.
            </p>
            {contact.length > 0 ? (
              <div className="mt-[8mm] grid grid-cols-2 gap-[4mm] border-t border-white/15 pt-[6mm]">
                {contact.map(([k, f]) => (
                  <div key={k}>
                    <div className="font-mono text-[7.5pt] uppercase tracking-[0.2em] text-white/45">{k}</div>
                    <div className="mt-[1mm] text-[11pt] text-white">{f.value}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-[8mm] border-t border-white/15 pt-[6mm] text-[11pt] text-white/80">Contact {site.company} for a demo.</div>
            )}
            <div className="mt-[12mm] flex items-center justify-between font-mono text-[8pt] text-white/40">
              <span>NexaLink ERP · {site.company}</span>
              <span>{EDITION}</span>
            </div>
          </div>
        </div>
      </Page>
    </div>
  );
}
