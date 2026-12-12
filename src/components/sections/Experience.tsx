"use client";

import { motion } from "framer-motion";
import { experiences } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="border-t border-emerald-border/40 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-3 font-mono text-xs tracking-widest text-gold">TRACK RECORD</p>
        <h2 className="max-w-xl font-display text-3xl leading-tight text-cream sm:text-4xl">
          Where I've worked.
        </h2>

        <div className="mt-14 space-y-12">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.role + exp.period}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="grid gap-6 border-l border-emerald-border/60 pl-6 md:grid-cols-[200px_1fr] md:border-l-0 md:border-t md:pl-0 md:pt-8"
            >
              <div>
                <p className="font-mono text-xs text-gold">{exp.period}</p>
                <p className="mt-1 text-xs text-cream-dim">{exp.location}</p>
              </div>
              <div>
                <h3 className="text-base font-medium text-cream">{exp.role}</h3>
                <p className="mt-0.5 text-sm text-cream-muted">{exp.company}</p>
                <ul className="mt-4 space-y-2">
                  {exp.highlights.map((h, j) => (
                    <li key={j} className="flex gap-2 text-sm leading-relaxed text-cream-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold/50" />
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="rounded-sm bg-emerald-surface px-2 py-0.5 font-mono text-[10px] text-cream-dim">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}