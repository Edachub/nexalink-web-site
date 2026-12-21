"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { site } from "@/config/site";
import { stats, type SceneName } from "@/config/content";
import { CountUp, Reveal, WordReveal } from "./Reveal";
import { AppWindow, Scene } from "./scenes";
import { Icon } from "./Icons";
import type { IconName } from "@/config/content";

const CYCLE: { scene: SceneName; label: string; icon: IconName; crumb: string }[] = [
  { scene: "orders", label: "Business", icon: "sales", crumb: "Business / Orders" },
  { scene: "purchase", label: "Purchase", icon: "purchase", crumb: "Purchase / PO approvals" },
  { scene: "shopfloor", label: "Manufacturing", icon: "manufacturing", crumb: "Manufacturing / Shop floor" },
  { scene: "quality", label: "Quality", icon: "quality", crumb: "Quality / Final inspection" },
  { scene: "accounts", label: "Accounts", icon: "accounts", crumb: "Accounts / Invoicing" },
  { scene: "hr", label: "HR", icon: "hr", crumb: "HR / Attendance" },
];

const CHIPS: { text: string; pos: CSSProperties; d: number }[] = [
  { text: "Quotation QT-0142 sent", pos: { left: "-6%", top: "7%" }, d: 0 },
  { text: "GR-1206 cleared to stock", pos: { right: "-4%", top: "-4%" }, d: 1.2 },
  { text: "Invoice INV-2412 posted", pos: { right: "-5%", bottom: "6%" }, d: 2.4 },
];

function Console() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setI((v) => (v + 1) % CYCLE.length), 3600);
    return () => clearInterval(id);
  }, [inView, reduce]);

  // Gentle tilt toward the pointer.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 120, damping: 18 });

  const cur = CYCLE[i];

  return (
    <div
      ref={ref}
      className="relative [perspective:1400px]"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.div style={{ rotateX: rx, rotateY: ry }} className="relative [transform-style:preserve-3d]">
        <AppWindow title={`NexaLink ERP — ${cur.crumb}`}>
          <div className="grid grid-cols-[auto_1fr] gap-4">
            <ul className="hidden w-36 space-y-0.5 sm:block">
              {CYCLE.map((c, k) => (
                <li key={c.label} className="relative">
                  {k === i && <motion.span layoutId="console-active" className="absolute inset-0 rounded-lg bg-signal-500/15 ring-1 ring-signal-500/40" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
                  <button
                    type="button"
                    onClick={() => setI(k)}
                    className={`relative flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${k === i ? "text-white" : "text-white/45 hover:text-white/80"}`}
                  >
                    <Icon name={c.icon} className="h-3.5 w-3.5" />
                    {c.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="relative min-h-[260px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={cur.scene}
                  initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Scene name={cur.scene} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <div className="mt-4 flex gap-1">
            {CYCLE.map((c, k) => (
              <div key={c.label} className="h-0.5 flex-1 overflow-hidden rounded bg-white/10">
                {k === i && <motion.div key={i} className="h-full bg-signal-500" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: reduce ? 0 : 3.6, ease: "linear" }} />}
                {k < i && <div className="h-full w-full bg-white/30" />}
              </div>
            ))}
          </div>
        </AppWindow>

        {CHIPS.map((c) => (
          <motion.div
            key={c.text}
            className="absolute hidden items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-ink-raise/90 px-3 py-1.5 text-[11px] text-white shadow-xl backdrop-blur md:flex"
            style={c.pos}
            initial={{ opacity: 0, y: 10 }}
            animate={reduce ? { opacity: 1 } : { opacity: [0, 1, 1, 0], y: [10, 0, 0, -10] }}
            transition={{ duration: 5, delay: c.d, repeat: reduce ? 0 : Infinity, repeatDelay: 2.2, times: [0, 0.12, 0.8, 1] }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {c.text}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);

  // Spotlight that follows the pointer across the blueprint grid.
  const sx = useMotionValue(-1000);
  const sy = useMotionValue(-1000);
  const spot = useTransform([sx, sy], ([x, y]) => `radial-gradient(520px circle at ${x}px ${y}px, rgba(255,91,31,0.14), transparent 60%)`);

  return (
    <section
      id="top"
      ref={ref}
      className="relative overflow-hidden bg-ink text-white"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        sx.set(e.clientX - r.left);
        sy.set(e.clientY - r.top);
      }}
    >
      <div aria-hidden className="blueprint pointer-events-none absolute inset-0 [mask-image:radial-gradient(80%_70%_at_50%_30%,black,transparent)]" />
      <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: spot }} />
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-cobalt-500/20 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-signal-500/15 blur-[120px]" />

      <motion.div style={{ scale, opacity, y }} className="container-content relative grid gap-14 pb-32 pt-32 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:pb-40 lg:pt-40">
        <div>
          <Reveal>
            <span className="label inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-white/70">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-signal-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-signal-500" />
              </span>
              Manufacturing ERP · by {site.company}
            </span>
          </Reveal>

          <h1 className="mt-6 text-5xl font-semibold leading-[0.98] sm:text-6xl lg:text-7xl">
            <WordReveal text="One system for the whole factory." accent={["whole", "factory"]} delay={0.1} />
          </h1>

          <Reveal delay={0.45}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/65">{site.description}</p>
          </Reveal>

          <Reveal delay={0.55}>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#contact" className="btn-signal">
                Request a demo
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d="M4 10h12m-5-5 5 5-5 5" /></svg>
              </a>
              <a href={site.brochure.href} download={site.brochure.fileName} className="btn-line border-white/20 text-white hover:border-white/50 hover:bg-white/5">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" /></svg>
                Download brochure
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.65}>
            <dl className="mt-14 grid max-w-xl grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="font-display text-3xl font-semibold text-white">
                    <CountUp to={s.value} suffix={s.suffix} />
                  </dt>
                  <dd className="mt-1 text-xs leading-snug text-white/50">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.3} y={40}>
          <Console />
        </Reveal>
      </motion.div>
    </section>
  );
}
