"use client";

import { motion, useReducedMotion } from "framer-motion";
import { flow, modules } from "@/config/content";

/** Three brochure pages that float, and fan out when hovered. */
export function BrochureFan({ href, fileName }: { href: string; fileName: string }) {
  const reduce = useReducedMotion();
  const spring = { type: "spring" as const, stiffness: 160, damping: 18 };

  return (
    <motion.a
      href={href}
      download={fileName}
      aria-label="Download the NexaLink ERP brochure"
      className="relative mx-auto block h-[420px] w-full max-w-[440px] cursor-pointer"
      initial="rest"
      whileHover="open"
      animate="rest"
    >
      {/* back page: modules */}
      <motion.div
        variants={{ rest: { rotate: -9, x: -36, y: 10 }, open: { rotate: -18, x: -120, y: 0 } }}
        transition={spring}
        className="absolute left-1/2 top-4 h-[380px] w-[268px] -translate-x-1/2 rounded-lg bg-paper p-5 shadow-2xl shadow-black/50"
      >
        <span className="label text-[8px] text-signal-600">Modules</span>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {modules.slice(0, 8).map((m) => (
            <div key={m.key} className="rounded-md border border-paper-line bg-white p-2">
              <div className="h-1.5 w-6 rounded bg-signal-500" />
              <div className="mt-1.5 text-[8px] font-semibold leading-tight text-ink">{m.name}</div>
              <div className="mt-1 space-y-0.5">
                <div className="h-0.5 w-full rounded bg-paper-line" />
                <div className="h-0.5 w-3/4 rounded bg-paper-line" />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* middle page: the flow */}
      <motion.div
        variants={{ rest: { rotate: 6, x: 34, y: 18 }, open: { rotate: 14, x: 118, y: 6 } }}
        transition={spring}
        className="absolute left-1/2 top-4 h-[380px] w-[268px] -translate-x-1/2 rounded-lg bg-white p-5 shadow-2xl shadow-black/50"
      >
        <span className="label text-[8px] text-signal-600">One connected flow</span>
        <ol className="mt-3 space-y-1.5">
          {flow.map((f, i) => (
            <li key={f.step} className="flex items-center gap-2">
              <span className="grid h-4 w-4 place-items-center rounded-full bg-ink font-mono text-[6px] text-white">{i + 1}</span>
              <span className="text-[8px] font-medium text-ink">{f.step}</span>
              <span className="ml-auto font-mono text-[6px] text-signal-600">{f.doc}</span>
            </li>
          ))}
        </ol>
      </motion.div>

      {/* cover */}
      <motion.div
        variants={{ rest: { rotate: 0, y: 0 }, open: { rotate: -2, y: -18, scale: 1.03 } }}
        transition={spring}
        className="absolute left-1/2 top-4 h-[380px] w-[268px] -translate-x-1/2 overflow-hidden rounded-lg bg-ink p-6 text-white shadow-2xl shadow-black/60 ring-1 ring-white/10"
      >
        <div className="blueprint absolute inset-0 opacity-70" />
        <motion.div
          className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-signal-500/40 blur-3xl"
          animate={reduce ? undefined : { scale: [1, 1.2, 1], opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="relative flex h-full flex-col">
          <span className="label text-[8px] text-white/60">EDAC Multitech · Brochure</span>
          <div className="mt-auto">
            <div className="font-display text-4xl font-semibold leading-none">
              NexaLink<span className="text-signal-500">.</span>
            </div>
            <div className="mt-3 text-[11px] leading-snug text-white/70">One system for the whole factory.</div>
            <div className="mt-6 flex items-center gap-2">
              <span className="h-px flex-1 bg-white/20" />
              <span className="label text-[7px] text-white/50">Manufacturing ERP</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* download badge */}
      <motion.span
        variants={{ rest: { y: 0, opacity: 0.9 }, open: { y: -8, opacity: 1 } }}
        className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-signal-500 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-signal-500/40"
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" />
        </svg>
        PDF
      </motion.span>
    </motion.a>
  );
}
