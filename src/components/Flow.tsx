"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { flow, marquee } from "@/config/content";
import { Reveal, WordReveal } from "./Reveal";

/** Endless ribbon of the documents NexaLink produces. */
export function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="relative overflow-hidden border-y border-paper-line py-5 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {items.map((m, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl font-medium text-ink/70 sm:text-3xl">
            {m}
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-signal-500" fill="currentColor" aria-hidden>
              <path d="M12 2l2.4 7.6H22l-6.2 4.5 2.4 7.6L12 17.2l-6.2 4.5 2.4-7.6L2 9.6h7.6z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}

// 12 stations laid out as a snake: 4 per row, 3 rows, in a 1200 x 540 drawing.
const XS = [150, 450, 750, 1050];
const YS = [90, 270, 450];
const POINTS = flow.map((_, i) => {
  const row = Math.floor(i / 4);
  const col = i % 4;
  return { x: row % 2 === 0 ? XS[col] : XS[3 - col], y: YS[row] };
});
const PATH = "M150 90 H1050 C1160 90 1160 270 1050 270 H150 C40 270 40 450 150 450 H1050";

function FlowDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(useTransform(scrollYProgress, [0.04, 0.92], [0, 1]), { stiffness: 90, damping: 24, mass: 0.4 });
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const p = Math.min(1, Math.max(0, (v - 0.04) / 0.88));
    setActive(Math.min(flow.length - 1, Math.floor(p * flow.length)));
  });

  const step = flow[active];
  const pt = POINTS[active];

  return (
    <div ref={ref} className="relative hidden h-[340vh] lg:block">
      <div className="sticky top-0 flex h-screen flex-col justify-center py-24">
        <div className="relative mx-auto aspect-[1200/540] w-full max-w-[1100px]">
          <svg viewBox="0 0 1200 540" className="absolute inset-0 h-full w-full" fill="none">
            <path d={PATH} stroke="#d9d3c5" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
            <motion.path d={PATH} stroke="url(#flow-grad)" strokeWidth="4" strokeLinecap="round" style={{ pathLength: progress }} />
            <defs>
              <linearGradient id="flow-grad" x1="0" y1="0" x2="1200" y2="540" gradientUnits="userSpaceOnUse">
                <stop stopColor="#ff5b1f" />
                <stop offset="1" stopColor="#2f6bff" />
              </linearGradient>
            </defs>
          </svg>

          {POINTS.map((p, i) => (
            <div key={flow[i].step} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${(p.x / 1200) * 100}%`, top: `${(p.y / 540) * 100}%` }}>
              <motion.div
                className="grid h-11 w-11 place-items-center rounded-full border-2 font-mono text-[11px] font-semibold"
                animate={{
                  borderColor: i <= active ? "#ff5b1f" : "#d9d3c5",
                  backgroundColor: i < active ? "#ff5b1f" : "#f3f1ec",
                  color: i < active ? "#ffffff" : i === active ? "#ff5b1f" : "#8a8476",
                  scale: i === active ? 1.15 : 1,
                }}
                transition={{ duration: 0.35 }}
              >
                {String(i + 1).padStart(2, "0")}
              </motion.div>
              <div className={`absolute left-1/2 top-[52px] w-40 -translate-x-1/2 text-center transition-colors duration-300 ${i <= active ? "text-ink" : "text-ink/40"}`}>
                <div className="font-display text-sm font-semibold">{flow[i].step}</div>
                <div className="label mt-0.5 text-[9px] text-ink/45">{flow[i].module}</div>
              </div>
            </div>
          ))}

          {/* The order itself, travelling the line. Sits beside the station
              (left of it on the right half) so it never covers another row. */}
          <motion.div
            className="pointer-events-none absolute z-10 h-0 w-0"
            animate={{ left: `${(pt.x / 1200) * 100}%`, top: `${(pt.y / 540) * 100}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: pt.x > 600 ? 10 : -10, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3 }}
                style={{ y: "-50%" }}
                className={`absolute top-0 w-56 rounded-xl bg-ink p-3 text-white shadow-2xl shadow-ink/30 ${pt.x > 600 ? "right-[34px]" : "left-[34px]"}`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-signal-400">{step.doc}</span>
                  <span className="label text-[9px] text-white/45">{step.module}</span>
                </div>
                <div className="mt-1 text-xs leading-snug text-white/75">{step.detail}</div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
        <div className="mx-auto mt-10 flex items-center gap-3 font-mono text-xs text-ink/50">
          <span>Scroll</span>
          <div className="h-px w-40 overflow-hidden bg-paper-line">
            <motion.div className="h-full origin-left bg-signal-500" style={{ scaleX: progress }} />
          </div>
          <span>
            {String(active + 1).padStart(2, "0")} / {flow.length}
          </span>
        </div>
      </div>
    </div>
  );
}

function FlowList() {
  return (
    <ol className="relative space-y-6 pl-10 lg:hidden">
      <span className="absolute bottom-3 left-[15px] top-3 w-px bg-paper-line" aria-hidden />
      {flow.map((f, i) => (
        <Reveal as="li" key={f.step} delay={0.03 * (i % 4)} className="relative">
          <span className="absolute -left-10 grid h-8 w-8 place-items-center rounded-full border-2 border-signal-500 bg-paper font-mono text-[10px] font-semibold text-signal-600">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-lg font-semibold">{f.step}</h3>
            <span className="font-mono text-xs text-signal-600">{f.doc}</span>
          </div>
          <p className="label mt-0.5 text-[9px] text-ink/45">{f.module}</p>
          <p className="mt-1 text-sm text-ink/65">{f.detail}</p>
        </Reveal>
      ))}
    </ol>
  );
}

export function Flow() {
  return (
    <section id="flow" className="sheet z-10 bg-paper pb-16 pt-20 sm:pt-28">
      <div className="container-content">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <Reveal>
              <span className="label text-signal-600">01 · One record, every department</span>
            </Reveal>
            <h2 className="section-title mt-5">
              <WordReveal text="Enquiry to ledger, without typing it twice." accent={["twice."]} />
            </h2>
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-md text-lg leading-relaxed text-ink/60 lg:ml-auto">
              Follow one order through the factory. Each department picks up exactly where the last one stopped - same record, same numbers, every document produced on the way.
            </p>
          </Reveal>
        </div>
      </div>
      <div className="mt-14">
        <Marquee />
      </div>
      <div className="container-content mt-14 lg:mt-0">
        <FlowDiagram />
        <FlowList />
      </div>
    </section>
  );
}
