"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { site } from "@/config/site";
import { Reveal } from "./Reveal";

const STATEMENT =
  "We build software for factories the way factories work: one record for every order, every department on the same page, and nothing typed twice.";

const PRINCIPLES = [
  ["One system, not ten tools", "Sales, engineering, purchase, stores, production, quality, accounts and HR share the same records."],
  ["Made for manufacturing", "BOMs, job cards, machine time, inspection and costing are the core of the product."],
  ["Grows with you", "Regular updates delivered inside the app, shaped by the people using it on the floor."],
  ["Backed by the builders", `Designed, built and supported end to end by ${site.founder.name}.`],
];

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {word}
    </motion.span>
  );
}

export function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = STATEMENT.split(" ");

  return (
    <section id="about" className="sheet z-[58] bg-paper py-24 sm:py-32">
      <div className="container-content">
        <Reveal>
          <span className="label text-signal-600">07 · About {site.founder.name}</span>
        </Reveal>
        <p ref={ref} className="relative mt-8 max-w-5xl font-display text-3xl font-medium leading-[1.2] tracking-tight sm:text-5xl" aria-label={STATEMENT}>
          {words.map((w, i) => (
            <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
          ))}
        </p>

        <div className="mt-20 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map(([t, b], i) => (
            <Reveal key={t} delay={i * 0.08}>
              <div className="border-t-2 border-ink pt-5">
                <span className="font-mono text-xs text-signal-600">0{i + 1}</span>
                <h3 className="mt-3 text-xl font-semibold">{t}</h3>
                <p className="mt-2 leading-relaxed text-ink/60">{b}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
