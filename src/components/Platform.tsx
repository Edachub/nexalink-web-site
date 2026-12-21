"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { platform } from "@/config/content";
import { Icon } from "./Icons";
import { Reveal, WordReveal } from "./Reveal";
import { Scene } from "./scenes";

/** The phone: approvals arriving and being approved with a thumb. */
function PhoneScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setN((v) => v + 1), 1600);
    return () => clearInterval(id);
  }, [inView, reduce]);

  const items = [
    ["PO-0885", "Precision Bearings", "₹ 86,200"],
    ["PR-0531", "Raw material · SS-304", "250 kg"],
    ["LV-0093", "Leave · 0.5 day LOP", "Bala"],
    ["OT-1221", "Overtime · 2.5 h", "Anu"],
    ["PO-0887", "Delta Fasteners", "₹ 31,750"],
  ];
  const list = Array.from({ length: 4 }, (_, k) => items[(n + k) % items.length]);

  return (
    <div ref={ref} className="flex h-full flex-col bg-ink-soft px-3 pb-3 pt-7 text-white">
      <div className="flex items-center justify-between">
        <span className="font-display text-sm font-semibold">Approvals</span>
        <span className="rounded-full bg-signal-500 px-1.5 text-[9px] font-semibold">{4 + (n % 3)}</span>
      </div>
      <div className="relative mt-3 flex-1 space-y-1.5 overflow-hidden">
        <AnimatePresence initial={false}>
          {list.map(([no, what, v], k) => (
            <motion.div
              key={`${no}-${n + k}`}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: 60, transition: { duration: 0.35 } }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className={`rounded-lg border p-2 ${k === 0 ? "border-emerald-400/40 bg-emerald-500/10" : "border-white/[0.07] bg-white/[0.04]"}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] text-white">{no}</span>
                {k === 0 ? <span className="text-[8px] font-semibold text-emerald-300">Approved ✓</span> : <span className="text-[8px] text-white/40">{v}</span>}
              </div>
              <div className="truncate text-[9px] text-white/55">{what}</div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Devices() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const phoneY = useTransform(scrollYProgress, [0, 1], [90, -60]);
  const laptopY = useTransform(scrollYProgress, [0, 1], [30, -20]);

  return (
    <div ref={ref} className="relative mx-auto max-w-[860px] pb-10 pt-6">
      {/* laptop */}
      <motion.div style={{ y: laptopY }} className="relative mx-auto w-[88%]">
        <div className="rounded-t-2xl border border-ink-line bg-ink p-2.5 pb-0 shadow-[0_50px_100px_-40px_rgba(13,16,21,0.6)]">
          <div className="overflow-hidden rounded-t-lg border border-white/5 bg-ink-soft p-4">
            <Scene name="dashboard" />
          </div>
        </div>
        <div className="relative h-4 rounded-b-xl bg-gradient-to-b from-[#c9c4b8] to-[#a9a396]">
          <div className="absolute left-1/2 top-0 h-1.5 w-24 -translate-x-1/2 rounded-b-md bg-[#8f897c]" />
        </div>
      </motion.div>
      {/* phone */}
      <motion.div style={{ y: phoneY }} className="absolute -bottom-4 right-0 w-[150px] sm:right-2 sm:w-[190px]">
        <div className="relative aspect-[9/19] rounded-[28px] border-[6px] border-ink bg-ink shadow-[0_40px_80px_-20px_rgba(13,16,21,0.7)]">
          <div className="absolute left-1/2 top-1.5 z-10 h-3.5 w-14 -translate-x-1/2 rounded-full bg-ink" />
          <div className="h-full overflow-hidden rounded-[22px]">
            <PhoneScreen />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function Platform() {
  return (
    <section id="platform" className="sheet z-50 bg-paper py-24 sm:py-32">
      <div className="container-content">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <Reveal>
              <span className="label text-signal-600">05 · Platform</span>
            </Reveal>
            <h2 className="section-title mt-5">
              <WordReveal text="At the desk and on the floor." accent={["floor."]} />
            </h2>
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-md text-lg leading-relaxed text-ink/60 lg:ml-auto">
              The Windows app for full working days, the Android app for approvals and updates on the move - both on the same live records.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-16">
          <Devices />
        </Reveal>

        <ul className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-paper-line bg-paper-line sm:grid-cols-2 lg:grid-cols-3">
          {platform.map((p, i) => (
            <Reveal as="li" key={p.title} delay={(i % 3) * 0.08} className="group relative bg-paper p-8 transition-colors duration-500 hover:bg-white">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-white transition-[transform,background-color] duration-500 group-hover:-rotate-6 group-hover:bg-signal-500">
                <Icon name={p.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-6 text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-ink/60">{p.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
