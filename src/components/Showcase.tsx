"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { showcase } from "@/config/content";
import { Reveal, WordReveal } from "./Reveal";
import { AppWindow, Scene } from "./scenes";

function Step({ index, onActive }: { index: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);
  const s = showcase[index];

  return (
    <div ref={ref} className="flex min-h-0 flex-col justify-center py-10 lg:min-h-[78vh] lg:py-0">
      <Reveal>
        <span className="label text-signal-600">
          {String(index + 1).padStart(2, "0")} · {s.label}
        </span>
        <h3 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">{s.title}</h3>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-ink/60">{s.body}</p>
        <ul className="mt-6 space-y-2">
          {s.bullets.map((b) => (
            <li key={b} className="flex items-center gap-3 text-[15px] text-ink/80">
              <span className="h-1.5 w-1.5 rounded-full bg-signal-500" />
              {b}
            </li>
          ))}
        </ul>
      </Reveal>
      {/* phones and tablets: the scene sits under its own text */}
      <Reveal delay={0.1} className="mt-8 lg:hidden">
        <AppWindow title={`NexaLink ERP — ${s.label}`}>
          <Scene name={s.scene} />
        </AppWindow>
      </Reveal>
    </div>
  );
}

export function Showcase() {
  const [active, setActive] = useState(0);
  const s = showcase[active];

  return (
    <section id="in-action" className="sheet z-30 bg-paper py-24 sm:py-32">
      <div aria-hidden className="blueprint-light pointer-events-none absolute inset-0 [mask-image:linear-gradient(180deg,black,transparent_40%)]" />
      <div className="container-content relative">
        <div className="max-w-3xl">
          <Reveal>
            <span className="label text-signal-600">03 · In action</span>
          </Reveal>
          <h2 className="section-title mt-5">
            <WordReveal text="See the work move." accent={["move."]} />
          </h2>
        </div>

        <div className="mt-10 grid gap-10 lg:mt-0 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            {showcase.map((_, i) => (
              <Step key={i} index={i} onActive={setActive} />
            ))}
          </div>

          <div className="relative hidden lg:block">
            <div className="sticky top-0 flex h-screen items-center">
              <div className="relative w-full">
                <div className="absolute -left-10 top-1/2 flex -translate-y-1/2 flex-col gap-2">
                  {showcase.map((x, i) => (
                    <motion.span key={x.label} className="w-1 rounded-full" animate={{ height: i === active ? 32 : 10, backgroundColor: i === active ? "#ff5b1f" : "#d9d3c5" }} transition={{ duration: 0.4 }} />
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={s.scene}
                    initial={{ opacity: 0, y: 40, scale: 0.96, rotateX: 10 }}
                    animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                    exit={{ opacity: 0, y: -30, scale: 0.97, rotateX: -6 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="[perspective:1400px]"
                  >
                    <AppWindow title={`NexaLink ERP — ${s.label}`}>
                      <Scene name={s.scene} />
                    </AppWindow>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
