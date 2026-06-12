import { motion } from "framer-motion";
import { experience } from "../data/content";

export default function Experience() {
  return (
    <section className="px-6 sm:px-10 py-24 border-t border-line">
      <div className="mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-cyan mb-4"
        >
          Experience
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="font-display text-3xl sm:text-4xl font-semibold mb-12"
        >
          Where I've been
        </motion.h2>

        <div className="space-y-10">
          {experience.map((job, i) => (
            <motion.div
              key={job.company}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="grid sm:grid-cols-[200px_1fr] gap-6 sm:gap-10 border-l-2 border-line pl-6 sm:pl-10 relative"
            >
              <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-cyan" />
              <div>
                <p className="font-display font-semibold text-lg">{job.company}</p>
                <p className="text-sm text-muted">{job.role}</p>
                <p className="font-mono text-xs text-amber mt-2">{job.period}</p>
              </div>
              <ul className="space-y-2">
                {job.points.map((point) => (
                  <li key={point} className="text-sm text-muted leading-relaxed flex gap-2">
                    <span className="text-cyan flex-shrink-0">·</span>
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
