"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/** The brochure's real pages, fanned; they spread out when hovered. */
export function BrochureFan({ href, fileName, pages }: { href: string; fileName: string; pages: readonly string[] }) {
  const spring = { type: "spring" as const, stiffness: 160, damping: 18 };
  // back to front: page 3, page 2, cover
  const layers = [
    { src: pages[2], rest: { rotate: -9, x: -40, y: 12 }, open: { rotate: -17, x: -125, y: 2 } },
    { src: pages[1], rest: { rotate: 7, x: 38, y: 18 }, open: { rotate: 14, x: 120, y: 8 } },
    { src: pages[0], rest: { rotate: 0, x: 0, y: 0, scale: 1 }, open: { rotate: -2, x: 0, y: -18, scale: 1.03 } },
  ].filter((l) => l.src);

  return (
    <motion.a
      href={href}
      download={fileName}
      aria-label="Download the NexaLink brochure"
      className="relative mx-auto block h-[440px] w-full max-w-[460px] cursor-pointer"
      initial="rest"
      whileHover="open"
      animate="rest"
    >
      {layers.map((l, i) => (
        <motion.div
          key={l.src}
          variants={{ rest: l.rest, open: l.open }}
          transition={spring}
          className="absolute inset-x-0 top-2 mx-auto w-[280px]"
          style={{ zIndex: i }}
        >
          <Image
            src={l.src}
            alt={i === layers.length - 1 ? "NexaLink brochure cover" : "NexaLink brochure page"}
            width={910}
            height={1287}
            sizes="280px"
            className="h-auto w-full rounded-lg shadow-2xl shadow-black/60 ring-1 ring-white/10"
          />
        </motion.div>
      ))}

      <motion.span
        variants={{ rest: { y: 0, opacity: 0.95 }, open: { y: -8, opacity: 1 } }}
        className="absolute inset-x-0 bottom-0 z-10 mx-auto flex w-fit items-center gap-2 rounded-full bg-signal-500 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-signal-500/40"
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" />
        </svg>
        PDF
      </motion.span>
    </motion.a>
  );
}
