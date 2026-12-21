"use client";

/**
 * Small animated product scenes, drawn in code (no screenshots needed).
 * Every name and number here is made-up demo data.
 * Each scene only animates while it is on screen.
 */

import { createContext, useContext, useEffect, useRef, useState, type ReactElement, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import type { SceneName } from "@/config/content";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * True inside a scaled device mockup (laptop/phone): the scene keeps its
 * desktop layout there, because the page's screen-size breakpoints say
 * nothing about the size it is drawn at.
 */
export const FixedLayout = createContext(false);

/** A counter that ticks every `ms` while the element is on screen. */
function useTick(ms: number): [React.RefObject<HTMLDivElement | null>, number] {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.2 });
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setTick((t) => t + 1), ms);
    return () => clearInterval(id);
  }, [inView, reduce, ms]);
  return [ref, tick];
}

function Pill({ tone, children }: { tone: "ok" | "warn" | "signal" | "cobalt" | "mute"; children: ReactNode }) {
  const cls = {
    ok: "bg-emerald-500/15 text-emerald-300",
    warn: "bg-amber-500/15 text-amber-300",
    signal: "bg-signal-500/20 text-signal-300",
    cobalt: "bg-cobalt-500/20 text-cobalt-300",
    mute: "bg-white/10 text-white/60",
  }[tone];
  return <span className={`inline-flex items-center rounded-full px-2 py-0.5 font-mono text-[10px] font-medium ${cls}`}>{children}</span>;
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-white/[0.07] bg-white/[0.04] p-3 ${className}`}>{children}</div>;
}

function Bar({ value, tone = "cobalt" }: { value: number; tone?: "cobalt" | "signal" | "ok" }) {
  const bg = tone === "signal" ? "bg-signal-500" : tone === "ok" ? "bg-emerald-400" : "bg-cobalt-400";
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
      <motion.div className={`h-full rounded-full ${bg}`} animate={{ width: `${value}%` }} transition={{ duration: 1.1, ease: EASE }} />
    </div>
  );
}

/** A toast that slides in, stays, then is replaced by the next one. */
function Toast({ text, tick }: { text: string; tick: number }) {
  return (
    <div className="pointer-events-none absolute bottom-3 right-3 z-10">
      <AnimatePresence mode="wait">
        <motion.div
          key={tick}
          initial={{ opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="flex items-center gap-2 rounded-lg border border-white/10 bg-ink-raise/95 px-3 py-2 text-[11px] text-white shadow-xl shadow-black/40"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-signal-400" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-signal-500" />
          </span>
          {text}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// ---------------------------------------------------------------- scenes

function Orders() {
  const [ref, tick] = useTick(1700);
  const stages = ["Quoted", "Confirmed", "In production", "Inspected", "Dispatched"];
  const orders = [
    { no: "SO-0097", who: "Orion Pumps", base: 2 },
    { no: "SO-0098", who: "Vega Engineering", base: 0 },
    { no: "SO-0101", who: "Atlas Castings", base: 3 },
    { no: "SO-0104", who: "Nova Gears", base: 1 },
  ];
  const tones = ["mute", "cobalt", "signal", "warn", "ok"] as const;
  return (
    <div ref={ref} className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="label text-white/50">Orders · this week</span>
        <Pill tone="cobalt">Billing plan ₹ {(18.4 + (tick % 5) * 0.6).toFixed(1)} L</Pill>
      </div>
      {orders.map((o, i) => {
        const s = (o.base + tick + i) % stages.length;
        return (
          <Card key={o.no} className="flex items-center gap-3">
            <div className="w-20 shrink-0">
              <div className="font-mono text-[11px] text-white">{o.no}</div>
              <div className="truncate text-[10px] text-white/45">{o.who}</div>
            </div>
            <div className="flex-1">
              <Bar value={((s + 1) / stages.length) * 100} tone={s === 4 ? "ok" : "cobalt"} />
            </div>
            <AnimatePresence mode="wait">
              <motion.span key={s} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }}>
                <Pill tone={tones[s]}>{stages[s]}</Pill>
              </motion.span>
            </AnimatePresence>
          </Card>
        );
      })}
    </div>
  );
}

function Engineering() {
  const [ref, tick] = useTick(900);
  const rows = [
    { d: 0, t: "Pump assembly PA-200", q: "1" },
    { d: 1, t: "Casing, machined", q: "1" },
    { d: 2, t: "Casting CI FG-260", q: "1" },
    { d: 1, t: "Impeller sub-assembly", q: "1" },
    { d: 2, t: "Impeller blank SS-304", q: "1" },
    { d: 2, t: "Key 6x6x20", q: "2" },
    { d: 1, t: "Fasteners kit M10", q: "8" },
  ];
  const shown = (tick % (rows.length + 3)) + 1;
  return (
    <div ref={ref} className="grid grid-cols-[1fr_auto] gap-3">
      <Card>
        <div className="label mb-2 text-white/50">Bill of material · WO-0211</div>
        <ul className="space-y-1">
          {rows.map((r, i) => (
            <motion.li
              key={r.t}
              animate={{ opacity: i < shown ? 1 : 0.15, x: i < shown ? 0 : -6 }}
              transition={{ duration: 0.4 }}
              className="flex items-center justify-between text-[11px] text-white/80"
              style={{ paddingLeft: r.d * 14 }}
            >
              <span className="flex items-center gap-1.5">
                <span className={`h-1.5 w-1.5 rounded-sm ${r.d === 0 ? "bg-signal-500" : r.d === 1 ? "bg-cobalt-400" : "bg-white/40"}`} />
                {r.t}
              </span>
              <span className="font-mono text-white/45">×{r.q}</span>
            </motion.li>
          ))}
        </ul>
      </Card>
      <Card className="flex w-28 flex-col items-center justify-center gap-2">
        <div className="relative h-16 w-16 [perspective:240px]">
          <motion.div
            className="absolute inset-0 [transform-style:preserve-3d]"
            animate={{ rotateX: tick * 18, rotateY: tick * 30 }}
            transition={{ duration: 0.9, ease: "linear" }}
          >
            {["rotateY(0deg)", "rotateY(90deg)", "rotateY(180deg)", "rotateY(-90deg)", "rotateX(90deg)", "rotateX(-90deg)"].map((t) => (
              <div key={t} className="absolute inset-0 border border-cobalt-400/70 bg-cobalt-500/10" style={{ transform: `${t} translateZ(32px)` }} />
            ))}
          </motion.div>
        </div>
        <span className="label text-white/45">3D view</span>
      </Card>
    </div>
  );
}

function ShopFloor() {
  const [ref, tick] = useTick(1500);
  const machines = ["CNC-01", "VMC-02", "Lathe-03", "Press-04"];
  const util = (i: number) => 42 + ((tick * 17 + i * 29) % 52);
  const hourly = Array.from({ length: 10 }, (_, i) => 30 + ((i * 37 + tick * 11) % 60));
  const op = tick % 6;
  return (
    <div ref={ref} className="grid grid-cols-2 gap-2">
      <Card className="col-span-2 sm:col-span-1">
        <div className="label mb-2 text-white/50">Machine utilization</div>
        <div className="space-y-2">
          {machines.map((m, i) => (
            <div key={m} className="flex items-center gap-2">
              <span className="w-14 font-mono text-[10px] text-white/60">{m}</span>
              <Bar value={util(i)} tone={util(i) > 85 ? "signal" : "cobalt"} />
              <span className="w-8 text-right font-mono text-[10px] text-white/70">{util(i)}%</span>
            </div>
          ))}
        </div>
      </Card>
      <Card className="col-span-2 sm:col-span-1">
        <div className="label mb-2 text-white/50">Hourly output · today</div>
        <div className="flex h-[68px] items-end gap-1">
          {hourly.map((h, i) => (
            <motion.div key={i} className={`flex-1 rounded-sm ${i === hourly.length - 1 ? "bg-signal-500" : "bg-cobalt-400/70"}`} animate={{ height: `${h}%` }} transition={{ duration: 0.8, ease: EASE }} />
          ))}
        </div>
      </Card>
      <Card className="col-span-2">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-mono text-[11px] text-white">JC-2045 · Impeller</span>
          <Pill tone={op === 5 ? "ok" : "signal"}>{op === 5 ? "Completed" : `Operation ${op + 1} of 5`}</Pill>
        </div>
        <div className="grid grid-cols-5 gap-1">
          {["Turning", "Milling", "Drilling", "Balancing", "Inspection"].map((o, i) => (
            <div key={o} className="text-center">
              <motion.div className="h-1.5 rounded-full" animate={{ backgroundColor: i < op ? "#34d399" : i === op ? "#ff5b1f" : "rgba(255,255,255,0.12)" }} transition={{ duration: 0.4 }} />
              <span className="mt-1 block truncate text-[9px] text-white/50">{o}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function Purchase() {
  const [ref, tick] = useTick(1300);
  const pos = [
    { no: "PO-0884", sup: "Steelcraft Metals", amt: "₹ 2,48,500" },
    { no: "PO-0885", sup: "Precision Bearings", amt: "₹ 86,200" },
    { no: "PO-0886", sup: "Delta Fasteners", amt: "₹ 31,750" },
  ];
  const phase = tick % 8;
  const state = (i: number) => Math.max(0, Math.min(3, phase - i * 2 + 1));
  const label = ["Pending", "Checked", "Approved", "Ready to print"];
  const tone = ["mute", "cobalt", "ok", "signal"] as const;
  return (
    <div ref={ref} className="relative min-h-[210px] space-y-2">
      <span className="label text-white/50">PO approvals</span>
      {pos.map((p, i) => (
        <Card key={p.no} className="flex items-center gap-3">
          <motion.span
            className="grid h-7 w-7 shrink-0 place-items-center rounded-full border"
            animate={{ borderColor: state(i) >= 2 ? "#34d399" : "rgba(255,255,255,0.15)", backgroundColor: state(i) >= 2 ? "rgba(52,211,153,0.15)" : "rgba(0,0,0,0)" }}
          >
            <motion.svg viewBox="0 0 24 24" className="h-4 w-4 text-emerald-300" fill="none" stroke="currentColor" strokeWidth={2.5}>
              <motion.path d="m5 12 5 5 9-10" animate={{ pathLength: state(i) >= 2 ? 1 : 0 }} transition={{ duration: 0.5 }} />
            </motion.svg>
          </motion.span>
          <div className="min-w-0 flex-1">
            <div className="font-mono text-[11px] text-white">{p.no}</div>
            <div className="truncate text-[10px] text-white/45">{p.sup}</div>
          </div>
          <span className="hidden font-mono text-[11px] text-white/70 sm:block">{p.amt}</span>
          <Pill tone={tone[state(i)]}>{label[state(i)]}</Pill>
        </Card>
      ))}
      <Toast tick={Math.floor(tick / 3)} text={["Alert sent to approver · PO-0885", "PO-0884 approved - print unlocked", "Checker reply on PO-0886"][Math.floor(tick / 3) % 3]} />
    </div>
  );
}

function Stores() {
  const [ref, tick] = useTick(1600);
  const step = tick % 4;
  const locs = [
    { l: "Main store", v: 72 },
    { l: "Raw material yard", v: 48 },
    { l: "Shop floor", v: 31 },
  ];
  return (
    <div ref={ref} className="grid gap-2 sm:grid-cols-[1.2fr_1fr]">
      <Card>
        <div className="mb-2 flex items-center justify-between">
          <span className="font-mono text-[11px] text-white">GR-1206</span>
          <Pill tone={step >= 3 ? "ok" : step >= 2 ? "warn" : "cobalt"}>{["Received", "Charges added", "In inspection", "Cleared to stock"][step]}</Pill>
        </div>
        <div className="space-y-1 text-[11px] text-white/75">
          <div className="flex justify-between"><span>SS-304 round bar Ø40</span><span className="font-mono">250 kg</span></div>
          <div className="flex justify-between"><span>Bearing 6205-2RS</span><span className="font-mono">120 nos</span></div>
          <motion.div className="flex justify-between text-signal-300" animate={{ opacity: step >= 1 ? 1 : 0.2 }}>
            <span>+ Freight & loading</span>
            <span className="font-mono">₹ 4,200</span>
          </motion.div>
          <div className="mt-2 border-t border-white/10 pt-2 text-[10px] text-white/45">Stock value updated from this receipt</div>
        </div>
      </Card>
      <Card>
        <div className="label mb-2 text-white/50">Stock by location</div>
        <div className="space-y-2.5">
          {locs.map((x, i) => (
            <div key={x.l}>
              <div className="mb-1 flex justify-between text-[10px] text-white/60">
                <span>{x.l}</span>
                <span className="font-mono">{x.v + ((tick + i) % 3) * 4}%</span>
              </div>
              <Bar value={x.v + ((tick + i) % 3) * 4} tone={i === 0 ? "ok" : "cobalt"} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function Quality() {
  const [ref, tick] = useTick(800);
  const checks = ["Outer diameter 40.00 ±0.02", "Bore 25H7", "Surface finish Ra 1.6", "Hardness 48-52 HRC", "Visual - no burrs"];
  const done = tick % (checks.length + 4);
  const passed = done >= checks.length;
  return (
    <div ref={ref} className="relative grid gap-2 sm:grid-cols-[1.4fr_1fr]">
      <Card>
        <div className="label mb-2 text-white/50">Final inspection · JC-2045</div>
        <ul className="space-y-1.5">
          {checks.map((c, i) => (
            <li key={c} className="flex items-center gap-2 text-[11px] text-white/80">
              <motion.span
                className="grid h-4 w-4 place-items-center rounded border"
                animate={{ borderColor: i < done ? "#34d399" : "rgba(255,255,255,0.2)", backgroundColor: i < done ? "rgba(52,211,153,0.2)" : "rgba(0,0,0,0)" }}
              >
                {i < done && <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />}
              </motion.span>
              {c}
            </li>
          ))}
        </ul>
      </Card>
      <Card className="relative flex flex-col items-center justify-center overflow-hidden text-center">
        <AnimatePresence>
          {passed ? (
            <motion.div key="pass" initial={{ scale: 1.8, opacity: 0, rotate: -14 }} animate={{ scale: 1, opacity: 1, rotate: -8 }} exit={{ opacity: 0 }} transition={{ type: "spring", stiffness: 260, damping: 16 }} className="rounded-lg border-2 border-emerald-400 px-3 py-1 font-display text-lg font-bold tracking-widest text-emerald-300">
              PASSED
            </motion.div>
          ) : (
            <motion.div key="wait" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="font-mono text-[11px] text-white/50">
              Checking {Math.min(done + 1, checks.length)} / {checks.length}
            </motion.div>
          )}
        </AnimatePresence>
        <span className="mt-3 text-[10px] text-white/45">{passed ? "CoC-0412 issued" : "Lot held until it passes"}</span>
      </Card>
    </div>
  );
}

function Accounts() {
  const [ref, tick] = useTick(1400);
  const months = [42, 55, 48, 63, 71, 66];
  const total = 1248500 + (tick % 6) * 18250;
  return (
    <div ref={ref} className="relative grid min-h-[210px] gap-2 sm:grid-cols-[1fr_1.2fr]">
      <Card>
        <div className="label text-white/50">Invoice INV-2412</div>
        <div className="mt-2 font-display text-2xl font-semibold text-white">₹ {total.toLocaleString("en-IN")}</div>
        <div className="mt-1 text-[10px] text-white/45">incl. GST · Orion Pumps</div>
        <div className="mt-3 flex flex-wrap gap-1">
          <Pill tone="ok">Posted to ledger</Pill>
          <Pill tone="cobalt">Credit note ready</Pill>
        </div>
      </Card>
      <Card>
        <div className="label mb-2 text-white/50">Collections · 6 months</div>
        <div className="flex h-[92px] items-end gap-2">
          {months.map((m, i) => (
            <motion.div key={i} className={`flex-1 rounded-t ${i === months.length - 1 ? "bg-signal-500" : "bg-cobalt-400/70"}`} animate={{ height: `${m + ((tick + i) % 3) * 8}%` }} transition={{ duration: 0.9, ease: EASE }} />
          ))}
        </div>
      </Card>
      <Toast tick={Math.floor(tick / 2)} text={["Payment reminder e-mailed · 3 customers", "Receipt matched to INV-2407", "Ledger sync complete"][Math.floor(tick / 2) % 3]} />
    </div>
  );
}

function Hr() {
  const [ref, tick] = useTick(260);
  const people = ["Anu", "Bala", "Chitra", "Dev", "Esha", "Farid"];
  const days = 14;
  const codes = ["P", "P", "P", "P", "HD", "P", "A", "P", "P", "SL", "P", "P", "OT", "P"];
  const filled = tick % (people.length * days + 12);
  const color: Record<string, string> = {
    P: "bg-emerald-400/70",
    A: "bg-signal-500",
    HD: "bg-amber-400/80",
    SL: "bg-cobalt-400",
    OT: "bg-fuchsia-400/80",
  };
  return (
    <div ref={ref} className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="label text-white/50">Attendance · 1-14 Dec</span>
        <div className="flex gap-1">
          <Pill tone="signal">A = loss of pay</Pill>
          <Pill tone="warn">HD</Pill>
        </div>
      </div>
      <Card className="space-y-1">
        {people.map((p, r) => (
          <div key={p} className="flex items-center gap-1">
            <span className="w-12 text-[10px] text-white/60">{p}</span>
            {Array.from({ length: days }, (_, c) => {
              const idx = r * days + c;
              const code = codes[(c + r * 3) % codes.length];
              return (
                <motion.span
                  key={c}
                  className={`h-3.5 flex-1 rounded-[3px] ${idx < filled ? color[code] : "bg-white/[0.06]"}`}
                  animate={{ scale: idx === filled - 1 ? [1, 1.35, 1] : 1 }}
                  transition={{ duration: 0.3 }}
                />
              );
            })}
          </div>
        ))}
      </Card>
      <div className="grid grid-cols-3 gap-2 text-center">
        {[
          ["Present", "91%"],
          ["OT allowed", "18.5 h"],
          ["Leave pending", "2"],
        ].map(([k, v]) => (
          <Card key={k} className="!p-2">
            <div className="font-display text-sm font-semibold text-white">{v}</div>
            <div className="text-[9px] text-white/45">{k}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Control() {
  const [ref, tick] = useTick(700);
  const screens = ["Quotes", "Purchase orders", "Job cards", "Invoices", "Salary"];
  const on = (r: number, c: number) => ((r * 7 + c * 3 + Math.floor(tick / 2)) % 5) !== 0 && !(c === 2 && r % 2 === 0);
  return (
    <div ref={ref} className="grid gap-2 sm:grid-cols-[1.4fr_1fr]">
      <Card>
        <div className="mb-2 grid grid-cols-[1fr_repeat(3,36px)] gap-1 text-[9px] text-white/45">
          <span className="label">Role · Store keeper</span>
          <span className="text-center">View</span>
          <span className="text-center">Edit</span>
          <span className="text-center">Delete</span>
        </div>
        {screens.map((s, r) => (
          <div key={s} className="grid grid-cols-[1fr_repeat(3,36px)] items-center gap-1 py-0.5 text-[11px] text-white/80">
            <span>{s}</span>
            {[0, 1, 2].map((c) => (
              <span key={c} className="flex justify-center">
                <motion.span className="relative h-3.5 w-6 rounded-full" animate={{ backgroundColor: on(r, c) ? "#2f6bff" : "rgba(255,255,255,0.12)" }}>
                  <motion.span className="absolute top-0.5 h-2.5 w-2.5 rounded-full bg-white" animate={{ left: on(r, c) ? 12 : 2 }} transition={{ type: "spring", stiffness: 500, damping: 30 }} />
                </motion.span>
              </span>
            ))}
          </div>
        ))}
      </Card>
      <div className="space-y-2">
        <Card className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-500/15 text-emerald-300">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}><path d="M12 3 5 6v6c0 4.4 3 8 7 9 4-1 7-4.6 7-9V6l-7-3Z" /></svg>
          </span>
          <div>
            <div className="text-[11px] text-white">Authenticator sign-in</div>
            <div className="text-[9px] text-white/45">Required for admins</div>
          </div>
        </Card>
        <Card>
          <div className="label mb-1.5 text-white/50">Active sessions</div>
          {["Desktop · Stores PC", "Android · Purchase", "Desktop · Accounts"].map((s, i) => (
            <div key={s} className="flex items-center justify-between py-0.5 text-[10px] text-white/70">
              <span>{s}</span>
              <span className={`h-1.5 w-1.5 rounded-full ${(tick + i) % 4 === 0 ? "bg-white/20" : "bg-emerald-400"}`} />
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function Workspace() {
  const [ref, tick] = useTick(1100);
  const todos = ["Call Orion Pumps on SO-0097", "Approve PR-0530", "Review hourly output", "Send MOM to team"];
  const done = tick % (todos.length + 3);
  return (
    <div ref={ref} className="grid gap-2 sm:grid-cols-2">
      <Card>
        <div className="label mb-2 text-white/50">To-Do · today</div>
        {todos.map((t, i) => (
          <div key={t} className="flex items-center gap-2 py-1 text-[11px]">
            <motion.span className="h-3.5 w-3.5 rounded border" animate={{ backgroundColor: i < done ? "#ff5b1f" : "rgba(0,0,0,0)", borderColor: i < done ? "#ff5b1f" : "rgba(255,255,255,0.25)" }} />
            <motion.span animate={{ opacity: i < done ? 0.4 : 0.85 }} className={`text-white ${i < done ? "line-through" : ""}`}>
              {t}
            </motion.span>
          </div>
        ))}
      </Card>
      <Card>
        <div className="label mb-2 text-white/50">Daily update · Production</div>
        <p className="text-[11px] leading-relaxed text-white/75">
          412 parts finished across 3 shifts. VMC-02 back after spindle check. Two job cards moved to inspection.
          <span className="ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 animate-blink bg-signal-500" />
        </p>
        <div className="mt-3 flex gap-1">
          <Pill tone="cobalt">MOM-0058</Pill>
          <Pill tone="mute">3 actions</Pill>
        </div>
      </Card>
    </div>
  );
}

function Dashboard() {
  const [ref, tick] = useTick(1600);
  const fixed = useContext(FixedLayout);
  const kpis = [
    { k: "Open orders", v: 38 + (tick % 4) },
    { k: "Due this week", v: 12 + (tick % 3) },
    { k: "POs to approve", v: 5 + (tick % 2) },
    { k: "On-time %", v: 94 + (tick % 3) },
  ];
  const bars = [60, 74, 52, 88, 69, 81, 77];
  const pct = 62 + (tick % 5) * 5;
  return (
    <div ref={ref} className="grid gap-2">
      <div className={`grid gap-2 ${fixed ? "grid-cols-4" : "grid-cols-2 sm:grid-cols-4"}`}>
        {kpis.map((x) => (
          <Card key={x.k} className="!p-2.5">
            {/* re-keyed so each new value rises in; no exit step, so the number is never blank */}
            <motion.div key={x.v} initial={{ opacity: 0.2, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="font-display text-xl font-semibold text-white">
              {x.v}
            </motion.div>
            <div className="text-[10px] text-white/45">{x.k}</div>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-[1.6fr_1fr] gap-2">
        <Card>
          <div className="label mb-2 text-white/50">Dispatch value · weekly</div>
          <div className="flex h-[80px] items-end gap-1.5">
            {bars.map((b, i) => (
              <motion.div key={i} className={`flex-1 rounded-t ${i === (tick % bars.length) ? "bg-signal-500" : "bg-cobalt-400/70"}`} animate={{ height: `${b - ((tick + i) % 3) * 6}%` }} transition={{ duration: 0.8, ease: EASE }} />
            ))}
          </div>
        </Card>
        <Card className="flex flex-col items-center justify-center">
          <svg viewBox="0 0 36 36" className="h-16 w-16 -rotate-90">
            <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
            <motion.circle cx="18" cy="18" r="15" fill="none" stroke="#ff5b1f" strokeWidth="4" strokeLinecap="round" pathLength={100} strokeDasharray="100" initial={{ strokeDashoffset: 100 }} animate={{ strokeDashoffset: 100 - pct }} transition={{ duration: 1, ease: EASE }} />
          </svg>
          <span className="mt-1 font-mono text-[10px] text-white/60">Floor load {pct}%</span>
        </Card>
      </div>
    </div>
  );
}

function Documents() {
  const [ref, tick] = useTick(1300);
  const docs = ["Quotation", "Purchase order", "Job card", "Delivery challan", "Invoice", "Certificate of Conformance"];
  const front = tick % docs.length;
  return (
    <div ref={ref} className="relative flex h-[230px] items-center justify-center">
      {docs.map((d, i) => {
        const pos = (i - front + docs.length) % docs.length;
        return (
          <motion.div
            key={d}
            className="absolute w-40 rounded-lg bg-white p-3 shadow-2xl shadow-black/40"
            animate={{ x: (pos - 2.5) * 34, rotate: (pos - 2.5) * 5, y: pos === 5 ? -14 : Math.abs(pos - 2.5) * 4, zIndex: pos, scale: pos === 5 ? 1.06 : 0.94 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="flex items-center justify-between">
              <span className="h-2 w-8 rounded bg-signal-500" />
              <span className="font-mono text-[8px] text-slate-400">EDAC</span>
            </div>
            <div className="mt-2 text-[11px] font-semibold text-ink">{d}</div>
            <div className="mt-2 space-y-1">
              {[90, 70, 80, 55].map((w, k) => (
                <div key={k} className="h-1 rounded bg-slate-200" style={{ width: `${w}%` }} />
              ))}
            </div>
            <div className="mt-3 flex items-end justify-between">
              <div className="h-5 w-12 rounded border border-dashed border-slate-300" />
              <div className="h-6 w-6 rounded-full border-2 border-cobalt-500/60" />
            </div>
          </motion.div>
        );
      })}
      <div className="absolute bottom-0 right-0 flex items-center gap-1.5 rounded-lg border border-white/10 bg-ink-raise px-2.5 py-1.5 text-[10px] text-white/80">
        <span className="font-mono text-signal-400">ZIP</span> SO-0097 · all documents
      </div>
    </div>
  );
}

function Trace() {
  const [ref, tick] = useTick(700);
  const chain = [
    ["INV-2412", "Invoice"],
    ["DC-0675", "Delivery challan"],
    ["CoC-0412", "Final inspection"],
    ["JC-2045", "Job card"],
    ["GR-1206", "Goods receipt"],
    ["PO-0884", "Purchase order"],
    ["WO-0211", "Work order & BOM"],
    ["ENQ-0318", "Enquiry"],
  ];
  const lit = tick % (chain.length + 3);
  return (
    <div ref={ref} className="relative pl-5">
      <div className="absolute bottom-2 left-[7px] top-2 w-px bg-white/10" />
      <motion.div className="absolute left-[7px] top-2 w-px bg-signal-500" animate={{ height: `${Math.min(lit, chain.length) / chain.length * 96}%` }} transition={{ duration: 0.6, ease: EASE }} />
      <ul className="space-y-1.5">
        {chain.map(([no, what], i) => (
          <li key={no} className="relative flex items-center gap-3">
            <motion.span className="absolute -left-[17px] h-2.5 w-2.5 rounded-full border-2" animate={{ borderColor: i < lit ? "#ff5b1f" : "rgba(255,255,255,0.2)", backgroundColor: i < lit ? "#ff5b1f" : "#151a22" }} />
            <motion.div animate={{ opacity: i < lit ? 1 : 0.35, x: i < lit ? 0 : -4 }} className="flex w-full items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.04] px-2.5 py-1">
              <span className="font-mono text-[11px] text-white">{no}</span>
              <span className="text-[10px] text-white/50">{what}</span>
            </motion.div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const SCENES: Record<SceneName, () => ReactElement> = {
  orders: Orders,
  engineering: Engineering,
  shopfloor: ShopFloor,
  purchase: Purchase,
  stores: Stores,
  quality: Quality,
  accounts: Accounts,
  hr: Hr,
  control: Control,
  workspace: Workspace,
  dashboard: Dashboard,
  documents: Documents,
  trace: Trace,
};

export function Scene({ name }: { name: SceneName }) {
  const S = SCENES[name];
  return <S />;
}

/** A dark app window around a scene. */
export function AppWindow({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-white/10 bg-ink-soft shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] ${className}`}>
      <div className="flex items-center gap-2 border-b border-white/[0.07] bg-ink px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate font-mono text-[11px] text-white/50">{title}</span>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}
