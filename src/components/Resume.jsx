import { motion } from "framer-motion";

export default function Resume() {
  return (
    <section id="resume" className="px-6 sm:px-10 py-24 border-t border-line">
      <div className="mx-auto max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-cyan mb-4"
        >
          Resume
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="font-display text-3xl sm:text-4xl font-semibold mb-6"
        >
          Everything above, on one page
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-line bg-panel/50 overflow-hidden"
        >
          <object
            data="/resume.pdf"
            type="application/pdf"
            className="w-full h-[480px] sm:h-[640px]"
          >
            <p className="p-8 text-sm text-muted">
              Preview isn't available in this browser. Use the button below to view or download the resume.
            </p>
          </object>

          <div className="border-t border-line p-6 flex flex-wrap gap-4">
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center rounded-full bg-cyan text-ink px-6 py-3 font-display font-medium text-sm hover:bg-paper transition-colors"
            >
              Download resume
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-line px-6 py-3 font-display font-medium text-sm hover:border-cyan hover:text-cyan transition-colors"
            >
              Open in new tab
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
