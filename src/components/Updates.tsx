"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { updates } from "@/config/content";
import { Reveal, WordReveal } from "./Reveal";

const AREAS = ["All", ...Array.from(new Set(updates.map((u) => u.area)))];

export function Updates() {
  const [area, setArea] = useState("All");
  const shown = updates.filter((u) => area === "All" || u.area === area);

  return (
    <section id="updates" className="sheet z-40 overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-20 h-[480px] w-[480px] rounded-full bg-signal-500/10 blur-[140px]" />
      <div className="container-content relative">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl">
            <Reveal>
              <span className="label text-signal-400">04 · What&apos;s new</span>
            </Reveal>
            <h2 className="section-title mt-5">
              <WordReveal text="Shipped this season." accent={["season."]} />
            </h2>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/60">
                NexaLink grows with the factories that use it. Updates arrive inside the app - no reinstall, no downtime.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <LayoutGroup id="update-filter">
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter updates by area">
                {AREAS.map((a) => (
                  <button key={a} role="tab" aria-selected={area === a} onClick={() => setArea(a)} className={`relative rounded-full px-4 py-2 text-sm transition-colors duration-300 ${area === a ? "text-ink" : "text-white/60 hover:text-white"}`}>
                    {area === a && <motion.span layoutId="update-chip" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                    <span className="relative">{a}</span>
                  </button>
                ))}
              </div>
            </LayoutGroup>
          </Reveal>
        </div>

        <motion.ul layout className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((u) => {
              const first = u === updates[0];
              return (
                <motion.li
                  layout
                  key={u.title}
                  initial={{ opacity: 0, scale: 0.94, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className={`group relative overflow-hidden rounded-2xl border p-6 transition-colors duration-300 ${first ? "border-signal-500/40 bg-signal-500/[0.08]" : "border-white/10 bg-white/[0.03] hover:border-white/25"}`}
                >
                  <span aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-signal-500/0 blur-2xl transition-colors duration-500 group-hover:bg-signal-500/20" />
                  <div className="flex items-center justify-between">
                    <span className="label text-white/40">{u.date}</span>
                    <span className="flex items-center gap-2">
                      {first && <span className="label rounded-full bg-signal-500 px-2 py-0.5 text-[9px] text-white">Latest</span>}
                      <span className="label rounded-full border border-white/15 px-2 py-0.5 text-[9px] text-white/60">{u.area}</span>
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold leading-snug">{u.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{u.body}</p>
                  <span className="mt-5 block h-px w-0 bg-signal-500 transition-all duration-500 group-hover:w-full" />
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
