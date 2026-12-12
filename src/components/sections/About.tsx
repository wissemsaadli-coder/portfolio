"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { site } from "@/data/site";

export function About() {
  return (
    <section id="about" className="border-t border-emerald-border/40 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-16 md:grid-cols-[1fr_1.2fr] md:items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-sm border border-emerald-border/60 bg-emerald-surface"
          >
            <Image
              src="/images/about/profile.jfif"
              alt={site.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 380px"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="mb-3 font-mono text-xs tracking-widest text-gold">
              ABOUT
            </p>
            <h2 className="font-display text-3xl leading-tight text-cream sm:text-4xl">
              I bridge the gap between{" "}
              <span className="text-gold">security and software.</span>
            </h2>

            <div className="mt-8 space-y-5 text-sm leading-relaxed text-cream-muted">
              <p>
                For the past three years I've worked inside a SOC team —
                triaging alerts in Splunk and LogRhythm, investigating malicious
                activity, supporting Active Directory, and talking directly with
                clients. I know what it feels like when a tool slows an analyst
                down.
              </p>
              <p>
                That's why I build. I ship full-stack applications that automate
                the repetitive parts: incident detection pipelines, provider SLA
                tracking, MTTD/MTTR dashboards, Jira integrations. One platform
                I built cut manual response work by roughly 70%.
              </p>
              <p>
                I also use AI deliberately — Claude, Claude Code, and DeepSeek —
                as a force multiplier for engineering and analysis. The
                difference is that I direct it with a SOC analyst's discipline:
                threat-modeling first, reviewing every output, and refusing to
                trade security or code quality for speed. AI accelerates the
                work; it never lowers the bar.
              </p>
              <p>
                Outside of security, I'm the CEO and co-founder of{" "}
                <a
                  href={site.orderCraft}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold underline decoration-gold/30 underline-offset-4 transition-colors hover:decoration-gold"
                >
                  OrderCraft
                </a>
                , a QR ordering platform for restaurants.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-emerald-border/40 pt-8 sm:grid-cols-4">
              <div>
                <p className="font-display text-2xl text-cream">3+</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-cream-dim">
                  Years in SOC
                </p>
              </div>
              <div>
                <p className="font-display text-2xl text-cream">70%</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-cream-dim">
                  Work automated
                </p>
              </div>
              <div>
                <p className="font-display text-2xl text-cream">8+</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-cream-dim">
                  Shipped apps
                </p>
              </div>
              <div>
                <p className="font-display text-2xl text-cream">AI</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-cream-dim">
                  Assisted workflow
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
