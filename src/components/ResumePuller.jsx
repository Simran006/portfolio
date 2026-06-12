import { useEffect, useRef, useState } from "react";
import { motion, useAnimation } from "framer-motion";

// A small figure that climbs down from the top of the page on load,
// gently swings side to side while idle, and climbs back up if the
// visitor scrolls back to the very top. Clicking the tab jumps to the
// resume section.
export default function ResumePuller() {
  const controls = useAnimation();
  const [descended, setDescended] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    controls
      .start({
        y: 160,
        transition: { duration: 2.6, ease: [0.22, 1, 0.36, 1] },
      })
      .then(() => {
        setDescended(true);
        controls.start({
          rotate: [0, 6, -6, 0],
          transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
        });
      });
  }, [controls]);

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      const goingUp = y < lastY.current;
      lastY.current = y;

      if (y < 40 && goingUp && descended) {
        setDescended(false);
        controls.stop();
        controls.start({
          y: -10,
          rotate: 0,
          transition: { duration: 1.6, ease: [0.22, 1, 0.36, 1] },
        });
      } else if (y >= 40 && !descended) {
        setDescended(true);
        controls.stop();
        controls
          .start({ y: 160, rotate: 0, transition: { duration: 1.6, ease: [0.22, 1, 0.36, 1] } })
          .then(() => {
            controls.start({
              rotate: [0, 6, -6, 0],
              transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
            });
          });
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [controls, descended]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-40 h-0">
      <motion.div
        initial={{ y: -120, rotate: 0 }}
        animate={controls}
        style={{ transformOrigin: "top center" }}
        className="absolute right-6 sm:right-12 lg:right-20 flex flex-col items-center pointer-events-auto"
      >
        <div className="w-[3px] h-32 bg-gradient-to-b from-cyan/0 via-cyan/50 to-cyan absolute -top-32 left-1/2 -translate-x-1/2" />

        <svg width="72" height="100" viewBox="0 0 86 120" fill="none" className="drop-shadow-[0_0_20px_rgba(94,230,217,0.25)]">
          <path d="M43 18 L43 4" stroke="#5EE6D9" strokeWidth="2" strokeLinecap="round" />
          <circle cx="43" cy="26" r="11" fill="#FF9F5A" />
          <path d="M32 24c0-7 5-12 11-12s11 5 11 12c0 3-2 4-3 2-1-2-2-4-3-2-1 2-3 2-5 0-2-2-4-2-5 0-1 2-3 2-3 0-1-2 0-2-3 0" fill="#1F2733" />
          <path d="M30 40c0-3 3-5 13-5s13 2 13 5l4 38c0 3-2 5-5 5H31c-3 0-5-2-5-5z" fill="#5EE6D9" />
          <path d="M30 46 L20 70" stroke="#FF9F5A" strokeWidth="6" strokeLinecap="round" />
          <path d="M56 46 L66 70" stroke="#FF9F5A" strokeWidth="6" strokeLinecap="round" />
          <path d="M37 82 L33 116" stroke="#1F2733" strokeWidth="6" strokeLinecap="round" />
          <path d="M49 82 L53 116" stroke="#1F2733" strokeWidth="6" strokeLinecap="round" />
        </svg>

        <a
          href="#resume"
          className="-mt-2 inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-panel px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-cyan shadow-lg shadow-cyan/10 hover:bg-cyan hover:text-ink transition-colors"
        >
          Resume
        </a>
      </motion.div>
    </div>
  );
}
