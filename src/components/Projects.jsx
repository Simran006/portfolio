import { motion } from "framer-motion";
import { projects } from "../data/content";

export default function Projects() {
  return (
    <section id="work" className="px-6 sm:px-10 py-24 border-t border-line">
      <div className="mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-cyan mb-4"
        >
          Selected work
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="font-display text-3xl sm:text-4xl font-semibold mb-12"
        >
          Built under load
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="rounded-2xl border border-line bg-panel/50 overflow-hidden group hover:border-cyan/40 transition-colors"
            >
              <SignalGraphic index={i} />
              <div className="p-6 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-widest text-amber mb-2">
                  {project.subtitle}
                </p>
                <h3 className="font-display text-2xl font-semibold mb-3">{project.name}</h3>
                <p className="text-sm text-muted leading-relaxed mb-4">{project.description}</p>
                <ul className="space-y-1.5 mb-5">
                  {project.highlights.map((h) => (
                    <li key={h} className="text-sm text-muted flex gap-2">
                      <span className="text-cyan flex-shrink-0">·</span>
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <span key={s} className="font-mono text-xs px-2.5 py-1 rounded-md border border-line text-muted">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

// Animated SVG "live signal" strip representing streaming/real-time data
function SignalGraphic({ index }) {
  const bars = 28;
  return (
    <div className="h-28 bg-ink/60 border-b border-line flex items-end gap-1 px-6 overflow-hidden">
      {Array.from({ length: bars }).map((_, i) => {
        const seed = (i * (index + 3) * 17) % 100;
        const height = 20 + (seed % 70);
        return (
          <motion.span
            key={i}
            className="flex-1 rounded-t-sm bg-cyan/30 group-hover:bg-cyan/60 transition-colors"
            initial={{ height: 4 }}
            whileInView={{ height: `${height}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.02, ease: "easeOut" }}
          />
        );
      })}
    </div>
  );
}
