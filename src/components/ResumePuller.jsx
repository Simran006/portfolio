import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

// A small illustrated figure that appears to descend from the top of the
// page, gripping a tab labeled "Resume" — pulling it down as the visitor
// scrolls. Releases into a floating resume button once scrolled past.
export default function ResumePuller({ resumeHref }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Figure travels down then fades as the hero scrolls away
  const y = useTransform(scrollYProgress, [0, 0.6, 1], [-40, 140, 260]);
  const ribbonHeight = useTransform(scrollYProgress, [0, 0.6, 1], [60, 220, 320]);
  const opacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 1, 0]);
  const tilt = useTransform(scrollYProgress, [0, 1], [0, -6]);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[1px]">
      <motion.div
        style={{ y, opacity, rotate: tilt }}
        className="absolute right-6 sm:right-10 lg:right-16 flex flex-col items-center"
      >
        {/* ribbon connecting to the top edge */}
        <motion.div
          style={{ height: ribbonHeight }}
          className="w-[3px] bg-gradient-to-b from-cyan/0 via-cyan/60 to-cyan absolute -top-32 left-1/2 -translate-x-1/2"
        />

        {/* figure */}
        <svg width="86" height="120" viewBox="0 0 86 120" fill="none" className="drop-shadow-[0_0_20px_rgba(94,230,217,0.25)]">
          {/* arm reaching up to ribbon */}
          <path d="M43 18 L43 4" stroke="#5EE6D9" strokeWidth="2" strokeLinecap="round" />
          {/* head */}
          <circle cx="43" cy="26" r="11" fill="#FF9F5A" />
          {/* hair */}
          <path d="M32 24c0-7 5-12 11-12s11 5 11 12c0 3-2 4-3 2-1-2-2-4-3-2-1 2-3 2-5 0-2-2-4-2-5 0-1 2-3 2-3 0-1-2 0-2-3 0" fill="#1F2733" />
          {/* body / dress */}
          <path d="M30 40c0-3 3-5 13-5s13 2 13 5l4 38c0 3-2 5-5 5H31c-3 0-5-2-5-5z" fill="#5EE6D9" />
          {/* arms down */}
          <path d="M30 46 L20 70" stroke="#FF9F5A" strokeWidth="6" strokeLinecap="round" />
          <path d="M56 46 L66 70" stroke="#FF9F5A" strokeWidth="6" strokeLinecap="round" />
          {/* legs */}
          <path d="M37 82 L33 116" stroke="#1F2733" strokeWidth="6" strokeLinecap="round" />
          <path d="M49 82 L53 116" stroke="#1F2733" strokeWidth="6" strokeLinecap="round" />
        </svg>

        {/* the resume tab she's pulling */}
        <motion.a
          href={resumeHref}
          download
          className="-mt-3 inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-panel px-5 py-2 font-mono text-xs uppercase tracking-widest text-cyan shadow-lg shadow-cyan/10 hover:bg-cyan hover:text-ink transition-colors"
        >
          ↓ Resume
        </motion.a>
      </motion.div>
    </div>
  );
}
