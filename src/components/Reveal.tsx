"use client";

import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";
import { animate, motion, useInView, useReducedMotion, type Variants } from "framer-motion";

type Props = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "span";
};

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Fade, rise and un-blur when scrolled into view.
 * Respects reduced motion, and never leaves content hidden: a timer forces the
 * visible state if the observer never fires (e.g. a backgrounded tab).
 */
export function Reveal({ children, delay = 0, y = 28, className, as = "div" }: Props) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.12 });
  const [forced, setForced] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setForced(true), 2500);
    return () => clearTimeout(t);
  }, []);

  const variants: Variants = {
    // Same starting state on server and browser (no hydration mismatch);
    // with reduced motion the change is instant instead of animated.
    hidden: { opacity: 0, y, filter: "blur(8px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: reduce ? { duration: 0 } : { duration: 0.85, delay, ease: EASE },
    },
  };

  const common = {
    className,
    variants,
    initial: "hidden" as const,
    animate: inView || forced ? ("show" as const) : ("hidden" as const),
  };
  const setRef = ref as Ref<never>;

  if (as === "li") return <motion.li ref={setRef} {...common}>{children}</motion.li>;
  if (as === "section") return <motion.section ref={setRef} {...common}>{children}</motion.section>;
  if (as === "span") return <motion.span ref={setRef} {...common}>{children}</motion.span>;
  return <motion.div ref={setRef} {...common}>{children}</motion.div>;
}

/** A headline whose words rise into place one after another. */
export function WordReveal({ text, className, delay = 0, accent = [] }: { text: string; className?: string; delay?: number; accent?: string[] }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [forced, setForced] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setForced(true), 2500);
    return () => clearTimeout(t);
  }, []);
  const show = inView || forced;
  const words = text.split(" ");

  return (
    <span ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className={`inline-block ${accent.includes(w.replace(/[.,]/g, "")) ? "text-signal-500" : ""}`}
            initial={{ y: "110%" }}
            animate={show ? { y: "0%" } : undefined}
            transition={reduce ? { duration: 0 } : { duration: 0.9, delay: delay + i * 0.06, ease: EASE }}
          >
            {w}
            {i < words.length - 1 ? "\u00a0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** A number that counts up when it comes into view. */
export function CountUp({ to, suffix = "", className }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [n, setN] = useState(to);
  const started = useRef(false);

  useEffect(() => {
    // Server render shows the real figure; the count-up only replays it.
    if (!inView || started.current) return;
    started.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const controls = animate(0, to, { duration: 1.6, ease: EASE, onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref} className={className}>
      {n}
      {suffix}
    </span>
  );
}
