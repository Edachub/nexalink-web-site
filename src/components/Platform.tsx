"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { platform, type IconName } from "@/config/content";
import { Icon } from "./Icons";
import { Reveal, WordReveal } from "./Reveal";
import { FixedLayout, Scene } from "./scenes";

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

/** Design size of the laptop screen; it is drawn at this size and scaled to fit. */
const SCREEN_W = 960;
const SCREEN_H = 600;

const SIDEBAR: { label: string; icon: IconName }[] = [
  { label: "Dashboard", icon: "dashboard" },
  { label: "Business", icon: "sales" },
  { label: "Purchase", icon: "purchase" },
  { label: "Inventory", icon: "inventory" },
  { label: "Manufacturing", icon: "manufacturing" },
  { label: "Quality", icon: "quality" },
  { label: "Accounts", icon: "accounts" },
  { label: "HR", icon: "hr" },
  { label: "Reports", icon: "document" },
];

const PENDING = [
  ["SO-0097", "Orion Pumps", "Impeller PA-200", "24-12-2026", "In production"],
  ["SO-0098", "Vega Engineering", "Casing, machined", "27-12-2026", "Confirmed"],
  ["SO-0101", "Atlas Castings", "Pump assembly", "02-01-2027", "Quoted"],
  ["SO-0104", "Nova Gears", "Gear shaft 40", "05-01-2027", "Dispatched"],
];

/** The desktop app as it looks on a laptop: title bar, module sidebar, dashboard. Demo data. */
function LaptopApp() {
  return (
    <div className="flex h-full flex-col bg-ink-soft text-white" style={{ width: SCREEN_W, height: SCREEN_H }}>
      {/* Windows-style title bar */}
      <div className="flex h-9 shrink-0 items-center justify-between border-b border-white/[0.06] bg-ink px-4">
        <span className="flex items-center gap-2 text-[12px] text-white/70">
          <span className="h-3 w-3 rounded-[3px] bg-signal-500" />
          NexaLink ERP
        </span>
        <span className="flex items-center gap-5 text-[12px] text-white/50">
          <span>—</span>
          <span>▢</span>
          <span>✕</span>
        </span>
      </div>
      <div className="flex min-h-0 flex-1">
        {/* module sidebar */}
        <aside className="w-[176px] shrink-0 border-r border-white/[0.06] bg-ink/60 px-3 py-4">
          <div className="mb-4 px-2 text-[10px] font-medium uppercase tracking-[0.18em] text-white/35">Modules</div>
          <ul className="space-y-0.5">
            {SIDEBAR.map((m, i) => (
              <li key={m.label} className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12.5px] ${i === 0 ? "bg-signal-500/15 text-white ring-1 ring-signal-500/40" : "text-white/55"}`}>
                <Icon name={m.icon} className="h-3.5 w-3.5" />
                {m.label}
              </li>
            ))}
          </ul>
        </aside>
        {/* main area */}
        <main className="min-w-0 flex-1 overflow-hidden px-6 py-5">
          <div className="flex items-end justify-between">
            <div>
              <div className="font-display text-[22px] font-semibold leading-none">Dashboard</div>
              <div className="mt-1.5 text-[12px] text-white/45">A cross-department snapshot - orders, floor, purchase and payments.</div>
            </div>
            <div className="flex gap-1.5 text-[11px]">
              {["Today", "This week", "This month"].map((x, i) => (
                <span key={x} className={`rounded-full px-3 py-1 ${i === 1 ? "bg-white text-ink" : "border border-white/15 text-white/60"}`}>
                  {x}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-4">
            <Scene name="dashboard" />
          </div>
          <div className="mt-3 overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.03]">
            <div className="grid grid-cols-[90px_1.2fr_1.2fr_100px_110px] gap-2 border-b border-white/[0.07] px-3 py-2 text-[10px] uppercase tracking-[0.14em] text-white/40">
              <span>Order</span>
              <span>Customer</span>
              <span>Part</span>
              <span>Due</span>
              <span>Status</span>
            </div>
            {PENDING.map((r) => (
              <div key={r[0]} className="grid grid-cols-[90px_1.2fr_1.2fr_100px_110px] gap-2 border-b border-white/[0.04] px-3 py-2 text-[12px] text-white/75 last:border-0">
                <span className="font-mono text-white">{r[0]}</span>
                <span className="truncate">{r[1]}</span>
                <span className="truncate text-white/55">{r[2]}</span>
                <span className="font-mono text-white/55">{r[3]}</span>
                <span className={r[4] === "Dispatched" ? "text-emerald-300" : r[4] === "In production" ? "text-signal-300" : "text-cobalt-300"}>{r[4]}</span>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

/**
 * Draws its content at a fixed design size and scales it to the width it is
 * given, like a screenshot: text and layout shrink in proportion on every
 * screen instead of wrapping or overflowing.
 */
function ScaleToFit({ width, height, className = "", children }: { width: number; height: number; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / width));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);
  return (
    <div ref={ref} className={`relative w-full overflow-hidden ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      <div
        className="absolute left-0 top-0 origin-top-left transition-opacity duration-300"
        style={{ width, height, transform: `scale(${scale ?? 0})`, opacity: scale ? 1 : 0 }}
      >
        <FixedLayout.Provider value={true}>{children}</FixedLayout.Provider>
      </div>
    </div>
  );
}

/** Phone drawn at this size, then scaled. */
const PHONE_W = 230;
const PHONE_H = 486;

function Devices() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const phoneY = useTransform(scrollYProgress, [0, 1], [90, -60]);
  const laptopY = useTransform(scrollYProgress, [0, 1], [30, -20]);

  return (
    <div ref={ref} className="relative mx-auto max-w-[920px] pb-12 pt-6">
      {/* laptop: lid with bezel and camera, hinge, and a slightly wider base */}
      <motion.div style={{ y: laptopY }} className="relative ml-[3%] w-[84%] sm:ml-[4%] sm:w-[80%]">
        <div className="relative rounded-[14px] bg-[#0a0c10] px-[2.2%] pb-[2.6%] pt-[2.8%] shadow-[0_60px_90px_-50px_rgba(13,16,21,0.75)] ring-1 ring-black/40 sm:rounded-[20px]">
          <span aria-hidden className="absolute left-1/2 top-[1.1%] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#1d222b] ring-1 ring-white/10" />
          <ScaleToFit width={SCREEN_W} height={SCREEN_H} className="rounded-[4px] bg-ink-soft">
            <LaptopApp />
            {/* a faint screen reflection */}
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.06] via-transparent to-transparent" />
          </ScaleToFit>
        </div>
        {/* hinge */}
        <div aria-hidden className="mx-auto h-[5px] w-[92%] rounded-b-sm bg-gradient-to-b from-[#2a2f38] to-[#575b62]" />
        {/* base */}
        <div aria-hidden className="relative -mx-[7%] h-[12px] rounded-b-[18px] rounded-t-[3px] bg-gradient-to-b from-[#e4e0d6] via-[#c9c4b8] to-[#9e998d] shadow-[0_18px_30px_-14px_rgba(13,16,21,0.55)] sm:h-[18px] sm:rounded-b-[26px]">
          <span className="absolute left-1/2 top-0 h-[40%] w-[14%] -translate-x-1/2 rounded-b-lg bg-gradient-to-b from-[#a9a396] to-[#bdb8ac]" />
        </div>
      </motion.div>
      {/* phone: drawn at its design size and scaled, so the text always fits */}
      <motion.div style={{ y: phoneY }} className="absolute -bottom-6 right-0 w-[104px] sm:-bottom-2 sm:right-2 sm:w-[190px]">
        <ScaleToFit width={PHONE_W} height={PHONE_H} className="overflow-visible drop-shadow-[0_30px_40px_rgba(13,16,21,0.45)]">
          <div className="relative h-full w-full rounded-[34px] border-[7px] border-ink bg-ink">
            <div className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-ink" />
            <div className="h-full overflow-hidden rounded-[27px]">
              <PhoneScreen />
            </div>
          </div>
        </ScaleToFit>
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
