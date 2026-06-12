import { motion } from "framer-motion";
import { profile, stats } from "../data/content";

const lines = [
  "const dev = await find('frontend', { years: 3, location: 'Mumbai' });",
  "dev.stack = ['Angular', 'TypeScript', 'RxJS', 'NgRx'];",
  "dev.shipped.push('Jio Hotstar Matrix, 80M+ concurrent viewers');",
  "export default dev;",
];

export default function Hero() {
  return (
    <section id="top" className="relative pt-36 pb-24 px-6 sm:px-10 overflow-hidden">
      <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_60%,transparent_100%)]" />

      <div className="relative mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-cyan mb-6"
        >
          {profile.role} · {profile.location}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display tracking-tight max-w-3xl"
        >
          <span className="block text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05]">
            {profile.name}
          </span>
          <span className="mt-3 block text-xl sm:text-2xl lg:text-3xl font-medium leading-snug text-gradient">
            building interfaces that hold up under real traffic.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-xl text-muted text-base sm:text-lg leading-relaxed"
        >
          {profile.summary}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <a
            href="#work"
            className="inline-flex items-center rounded-full bg-cyan text-ink px-6 py-3 font-display font-medium text-sm hover:bg-paper transition-colors"
          >
            View work
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full border border-line px-6 py-3 font-display font-medium text-sm hover:border-cyan hover:text-cyan transition-colors"
          >
            Get in touch
          </a>
        </motion.div>

        {/* terminal panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 rounded-2xl border border-line bg-panel/70 backdrop-blur-sm overflow-hidden shadow-2xl shadow-black/40"
        >
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
            <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
            <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
            <span className="ml-3 font-mono text-xs text-muted">profile.ts</span>
          </div>
          <div className="p-5 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto">
            {lines.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 + i * 0.25 }}
                className="whitespace-pre"
              >
                <span className="text-muted mr-3">{String(i + 1).padStart(2, "0")}</span>
                <Highlighted code={line} />
              </motion.div>
            ))}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6 }}
              className="inline-block w-2 h-4 bg-cyan ml-7 animate-blink align-middle"
            />
          </div>
        </motion.div>

        {/* stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-px rounded-2xl border border-line overflow-hidden bg-line"
        >
          {stats.map((s) => (
            <div key={s.label} className="bg-panel/60 px-5 py-6">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-cyan">{s.value}</p>
              <p className="mt-1 text-xs text-muted leading-snug">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Highlighted({ code }) {
  const parts = code.split(/('.*?'|\[|\]|=>|=)/g);
  return (
    <span>
      {parts.map((part, i) => {
        if (part.startsWith("'")) return <span key={i} className="text-amber">{part}</span>;
        if (part === "=" || part === "=>") return <span key={i} className="text-cyan">{part}</span>;
        return <span key={i} className="text-paper/90">{part}</span>;
      })}
    </span>
  );
}
