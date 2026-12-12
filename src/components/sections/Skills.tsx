"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/data/skills";
import { site } from "@/data/site";
export function Skills() {
  return (
    <section id="skills" className="border-t border-emerald-border/40 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-3 font-mono text-xs tracking-widest text-gold">
          CAPABILITIES
        </p>
        <h2 className="max-w-xl font-display text-3xl leading-tight text-cream sm:text-4xl">
          The stack I use to defend and build.
        </h2>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <h3 className="mb-4 font-mono text-[11px] uppercase tracking-widest text-gold">
                {group.category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-sm border border-emerald-border/60 bg-emerald-surface px-3 py-1.5 text-xs text-cream-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-emerald-border/40 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] uppercase tracking-widest text-gold">
            AI Tools I Direct
          </p>
          <div className="flex flex-wrap gap-2">
            {site.aiTools.map((tool) => (
              <span
                key={tool}
                className="rounded-sm border border-gold/30 bg-gold/5 px-3 py-1.5 font-mono text-xs text-gold"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
