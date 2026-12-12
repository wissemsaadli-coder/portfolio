"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Lock } from "lucide-react";
import { projects } from "@/data/projects";

export function Projects({ limit }: { limit?: number }) {
  const displayed = limit ? projects.slice(0, limit) : projects;

  return (
    <section id="projects" className="border-t border-emerald-border/40 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="mb-3 font-mono text-xs tracking-widest text-gold">SELECTED WORK</p>
            <h2 className="max-w-xl font-display text-3xl leading-tight text-cream sm:text-4xl">
              Things I've built.
            </h2>
          </div>
          {limit && (
            <Link
              href="/projects"
              className="hidden items-center gap-1 text-sm text-cream-muted transition-colors hover:text-gold sm:flex"
            >
              All projects <ArrowUpRight size={14} />
            </Link>
          )}
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {displayed.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <Link
                href={`/projects/${project.slug}`}
                className="group block overflow-hidden rounded-sm border border-emerald-border/60 bg-emerald-surface transition-colors hover:border-gold/50"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-emerald-deep">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover opacity-85 transition-opacity group-hover:opacity-100"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                  {project.confidential && (
                    <span className="absolute right-3 top-3 flex items-center gap-1 rounded-sm bg-emerald-deep/85 px-2 py-1 font-mono text-[10px] text-cream-muted backdrop-blur">
                      <Lock size={10} /> Confidential
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-gold">
                        {project.category}
                      </p>
                      <h3 className="mt-1 text-base font-medium text-cream group-hover:text-gold">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs text-cream-muted">{project.subtitle}</p>
                    </div>
                    <ArrowUpRight size={16} className="mt-1 shrink-0 text-cream-dim transition-colors group-hover:text-gold" />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((s) => (
                      <span key={s} className="rounded-sm bg-emerald-deep px-2 py-0.5 font-mono text-[10px] text-cream-dim">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}