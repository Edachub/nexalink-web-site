import fs from "node:fs";
import path from "node:path";
import { site } from "@/config/site";
import { Reveal } from "./Reveal";
import { BrochureFan } from "./BrochureFan";

/** Size and page count of the brochure PDF, read when the site is built. */
function brochureMeta(): { pages: number; size: string } | null {
  try {
    const file = path.join(process.cwd(), "public", site.brochure.href);
    const buf = fs.readFileSync(file);
    const pages = (buf.toString("latin1").match(/\/Type\s*\/Page(?!s)/g) ?? []).length;
    const kb = buf.length / 1024;
    return { pages, size: kb > 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${Math.round(kb)} KB` };
  } catch {
    return null;
  }
}

export function Brochure() {
  const meta = brochureMeta();
  return (
    <section id="brochure" className="sheet z-[55] overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div aria-hidden className="blueprint pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(60%_70%_at_70%_50%,black,transparent)]" />
      <div className="container-content relative grid items-center gap-16 lg:grid-cols-[1fr_1fr]">
        <div>
          <Reveal>
            <span className="label text-signal-400">06 · Brochure</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="section-title mt-5">
              Take NexaLink <span className="text-signal-500">to the meeting.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/60">
              One flow for every department, everything inside each module, 60+ standard reports and what&apos;s new - in one printable PDF to share with your management, production and accounts teams.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a href={site.brochure.href} download={site.brochure.fileName} className="btn-signal !px-7 !py-4 text-base">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" />
                </svg>
                Download the brochure
              </a>
              {meta && (
                <span className="font-mono text-xs text-white/45">
                  PDF · {meta.pages} pages · {meta.size}
                </span>
              )}
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.15} y={50}>
          <BrochureFan href={site.brochure.href} fileName={site.brochure.fileName} pages={site.brochure.pages} />
        </Reveal>
      </div>
    </section>
  );
}
