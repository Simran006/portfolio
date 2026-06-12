import { motion } from "framer-motion";
import { education, achievements } from "../data/content";

export default function About() {
  return (
    <section id="about" className="px-6 sm:px-10 py-24 border-t border-line">
      <div className="mx-auto max-w-6xl grid lg:grid-cols-[1fr_1.2fr] gap-14 items-start">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan mb-4">About</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight">
            Three years of shipping things that can't afford to break.
          </h2>
          <p className="mt-6 text-muted leading-relaxed">
            I started out fixing form validations and DOM quirks in vanilla JS — that habit of
            understanding what's actually happening under a framework never left. Today most of my
            work is Angular at enterprise scale: dashboards that update in real time, state that
            stays predictable under load, and renders that don't jank when the data won't stop
            coming in.
          </p>
          <p className="mt-4 text-muted leading-relaxed">
            Outside of production code, I spend time in design tools shaping the systems that make
            UI decisions consistent, and I lean on AI tooling — Copilot, Cursor, Claude — to move
            faster without losing the details that make an interface feel considered.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid sm:grid-cols-2 gap-6"
        >
          <div className="rounded-2xl border border-line bg-panel/60 p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-amber mb-3">Education</p>
            <p className="font-display font-medium">{education.degree}</p>
            <p className="text-sm text-muted mt-1">{education.school}, {education.location}</p>
            <p className="text-sm text-muted mt-1">{education.period} · GPA {education.gpa}</p>
          </div>

          <div className="rounded-2xl border border-line bg-panel/60 p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-amber mb-3">Recognition</p>
            <ul className="space-y-2">
              {achievements.map((a) => (
                <li key={a} className="text-sm text-muted flex gap-2">
                  <span className="text-cyan mt-1.5 block h-1.5 w-1.5 rounded-full bg-cyan flex-shrink-0" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
