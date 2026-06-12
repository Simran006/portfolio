import { motion } from "framer-motion";
import { profile } from "../data/content";

export default function Contact() {
  return (
    <section id="contact" className="px-6 sm:px-10 py-24 border-t border-line">
      <div className="mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-cyan mb-4"
        >
          Get in touch
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="font-display text-3xl sm:text-5xl font-semibold leading-tight max-w-2xl"
        >
          Have a role, a project, or just want to talk frontend? Drop a line.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center rounded-full bg-cyan text-ink px-6 py-3 font-display font-medium text-sm hover:bg-paper transition-colors"
          >
            {profile.email}
          </a>
          <a
            href={`tel:${profile.phone}`}
            className="inline-flex items-center rounded-full border border-line px-6 py-3 font-display font-medium text-sm hover:border-cyan hover:text-cyan transition-colors"
          >
            {profile.phone}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mt-6 flex gap-6 font-mono text-sm text-muted"
        >
          <a href={profile.github} className="hover:text-cyan transition-colors">GitHub</a>
          <a href={profile.linkedin} className="hover:text-cyan transition-colors">LinkedIn</a>
        </motion.div>
      </div>
    </section>
  );
}
