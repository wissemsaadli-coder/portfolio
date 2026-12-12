"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Phone } from "lucide-react";
import { site } from "@/data/site";

export function Contact() {
  return (
    <section id="contact" className="border-t border-emerald-border/40 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="mb-3 font-mono text-xs tracking-widest text-gold">CONTACT</p>
          <h2 className="font-display text-3xl leading-tight text-cream sm:text-4xl">
            Let's talk security, code, or both.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-cream-muted">
            Open to SOC roles, full-stack positions, and freelance engagements.
            Direct line below — no forms, no gatekeepers.
          </p>

          <a
            href={`mailto:${site.email}`}
            className="mt-8 inline-flex items-center gap-2 rounded-sm bg-gold px-7 py-3 text-sm font-medium text-emerald transition-colors hover:bg-gold-light"
          >
            <Mail size={16} />
            {site.email}
          </a>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-8">
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-cream-muted transition-colors hover:text-gold">
              <Github size={16} /> GitHub
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-cream-muted transition-colors hover:text-gold">
              <Linkedin size={16} /> LinkedIn
            </a>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 text-sm text-cream-muted transition-colors hover:text-gold">
              <Phone size={16} /> Call
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}