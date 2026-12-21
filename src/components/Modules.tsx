"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { modules } from "@/config/content";
import { Icon } from "./Icons";
import { Reveal, WordReveal } from "./Reveal";
import { AppWindow, Scene } from "./scenes";

const AUTO_MS = 7000;

/** Pick a module, see it working. Plays through on its own until someone clicks. */
export function Modules() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || !inView || reduce) return;
    const id = setTimeout(() => setI((v) => (v + 1) % modules.length), AUTO_MS);
    return () => clearTimeout(id);
  }, [i, auto, inView, reduce]);

  const m = modules[i];
  const pick = (k: number) => {
    setAuto(false);
    setI(k);
  };

  return (
    <section ref={ref} id="modules" className="sheet z-20 overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div aria-hidden className="blueprint pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(180deg,black,transparent_70%)]" />
      <div className="container-content relative">
        <div className="max-w-3xl">
          <Reveal>
            <span className="label text-signal-400">02 · Modules</span>
          </Reveal>
          <h2 className="section-title mt-5">
            <WordReveal text="Ten departments. One login." accent={["One", "login."]} />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/60">
              Each team gets screens built for its own work, on records every other team can see. Pick a module to watch it run.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* module list */}
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0" role="tablist" aria-label="Modules">
            {modules.map((x, k) => (
              <button
                key={x.key}
                role="tab"
                aria-selected={k === i}
                onClick={() => pick(k)}
                className={`relative flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition-colors duration-300 ${k === i ? "text-white" : "text-white/50 hover:text-white/85"}`}
              >
                {k === i && <motion.span layoutId="module-active" className="absolute inset-0 rounded-xl border border-white/10 bg-white/[0.07]" transition={{ type: "spring", stiffness: 320, damping: 32 }} />}
                <span className={`relative grid h-8 w-8 place-items-center rounded-lg transition-colors duration-300 ${k === i ? "bg-signal-500 text-white" : "bg-white/5"}`}>
                  <Icon name={x.icon} className="h-4 w-4" />
                </span>
                <span className="relative whitespace-nowrap font-medium">{x.name}</span>
                {k === i && auto && inView && !reduce && (
                  <motion.span key={`p${i}`} className="absolute bottom-1 left-4 right-4 hidden h-px origin-left bg-signal-500/70 lg:block" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: AUTO_MS / 1000, ease: "linear" }} />
                )}
              </button>
            ))}
          </div>

          {/* detail */}
          <div className="relative min-h-[520px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={m.key}
                initial={{ opacity: 0, x: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: -24, filter: "blur(8px)" }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr]"
              >
                <div>
                  <span className="label text-white/40">
                    {String(i + 1).padStart(2, "0")} / {String(modules.length).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-3xl font-semibold sm:text-4xl">{m.name}</h3>
                  <p className="mt-3 text-lg text-white/60">{m.tagline}</p>
                  <ul className="mt-7 space-y-3">
                    {m.points.map((p, k) => (
                      <motion.li key={p} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + k * 0.07, duration: 0.45 }} className="flex gap-3 text-[15px] text-white/80">
                        <svg viewBox="0 0 20 20" className="mt-1 h-4 w-4 shrink-0 text-signal-400" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                          <path d="m4 10 4 4 8-8" />
                        </svg>
                        {p}
                      </motion.li>
                    ))}
                  </ul>
                </div>
                <motion.div initial={{ opacity: 0, y: 24, rotateX: 8 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="[perspective:1200px]">
                  <AppWindow title={`NexaLink ERP — ${m.name}`}>
                    <Scene name={m.scene} />
                  </AppWindow>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
