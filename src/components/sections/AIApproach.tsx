"use client";

import { motion } from "framer-motion";
import { Brain, ShieldCheck, Zap } from "lucide-react";
import { site } from "@/data/site";

const principles = [
  {
    icon: Zap,
    title: "Speed without shortcuts",
    body: "AI compresses the repetitive parts — scaffolding, refactors, test generation, log analysis — so I spend more time on architecture and threat modeling.",
  },
  {
    icon: ShieldCheck,
    title: "Security is never delegated",
    body: "Every AI-generated line is reviewed with a SOC analyst's lens: input validation, authz boundaries, injection surfaces, secret handling. No output ships unread.",
  },
  {
    icon: Brain,
    title: "Directed, not dependent",
    body: "Claude, Claude Code, and DeepSeek are tools in a workflow I control. I define the constraints, verify the output, and own the final result.",
  },
];

export function AIApproach() {
  return (
    <section className="border-t border-emerald-border/40 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-3 font-mono text-xs tracking-widest text-gold">
          WORKFLOW
        </p>
        <h2 className="max-w-2xl font-display text-3xl leading-tight text-cream sm:text-4xl">
          AI-assisted engineering,{" "}
          <span className="text-gold">security-first discipline.</span>
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cream-muted">
          I use AI the way a SOC analyst uses tooling — with clear constraints,
          verification at every step, and zero tolerance for risk or quality
          regression.
        </p>

        <div className="mt-14 grid gap-8 sm:grid-cols-3">
          {principles.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-sm border border-emerald-border/60 bg-emerald-surface p-6"
            >
              <p.icon size={20} className="text-gold" />
              <h3 className="mt-4 text-sm font-medium text-cream">{p.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-cream-muted">
                {p.body}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-widest text-cream-dim">
            Primary tools
          </span>
          {site.aiTools.map((tool) => (
            <span
              key={tool}
              className="rounded-sm border border-gold/30 bg-gold/5 px-2.5 py-1 font-mono text-[11px] text-gold"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
