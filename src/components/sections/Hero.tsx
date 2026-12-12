"use client";

import { motion } from "framer-motion";
import { ArrowDown, Terminal } from "lucide-react";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-grid-pattern">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-emerald/60 to-emerald" />

      <div className="relative mx-auto w-full max-w-6xl px-6 pt-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="mb-6 flex items-center gap-2 font-mono text-xs text-gold">
            <Terminal size={14} />
            <span>$ whoami</span>
          </div>

          <h1 className="max-w-3xl font-display text-5xl leading-[1.05] tracking-tight text-cream sm:text-6xl md:text-7xl">
            Security operations
            <br />
            <span className="text-gold">meets modern engineering.</span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-relaxed text-cream-muted">
            I'm {site.name} — a SOC Analyst and Full-Stack Developer. I
            investigate threats, monitor infrastructure, and build the internal
            tools that make security teams faster. Based in {site.location}.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3 text-sm font-medium text-emerald transition-colors hover:bg-gold-light"
            >
              View Projects
            </a>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-sm border border-emerald-border px-6 py-3 text-sm text-cream-muted transition-colors hover:border-gold hover:text-gold"
            >
              Get in Touch
            </a>
          </div>

          <div className="mt-16 flex flex-wrap items-center gap-6 font-mono text-xs text-cream-dim">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Splunk · LogRhythm
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Datadog · Dynatrace
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              MERN · TypeScript
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              AI-assisted engineering
            </span>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream-dim"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown size={18} />
      </motion.div>
    </section>
  );
}
