import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ExternalLink, Lock } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return {};
  return { title: `${project.title} — Wissem Saadli` };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  return (
    <>
      <Navbar />
      <main className="pt-16">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <Link href="/projects" className="mb-10 inline-flex items-center gap-2 text-sm text-cream-muted transition-colors hover:text-gold">
            <ArrowLeft size={14} /> All projects
          </Link>

          <p className="font-mono text-xs uppercase tracking-widest text-gold">{project.category}</p>
          <h1 className="mt-2 font-display text-4xl leading-tight text-cream sm:text-5xl">{project.title}</h1>
          <p className="mt-3 text-base text-cream-muted">{project.subtitle}</p>

          {project.confidential && (
            <div className="mt-6 flex items-center gap-2 rounded-sm border border-emerald-border/60 bg-emerald-surface px-4 py-3 text-xs text-cream-dim">
              <Lock size={14} />
              This project is under NDA. Details are generalized; screenshots are illustrative.
            </div>
          )}

          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-sm border border-emerald-border/60 bg-emerald-surface">
            <Image src={project.image} alt={project.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
          </div>

          <div className="mt-12 space-y-10">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest text-gold">Overview</h2>
              <p className="mt-3 text-sm leading-relaxed text-cream-muted">{project.description}</p>
            </div>

            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest text-gold">Highlights</h2>
              <ul className="mt-3 space-y-2">
                {project.highlights.map((h, i) => (
                  <li key={i} className="flex gap-2 text-sm leading-relaxed text-cream-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold/50" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest text-gold">Stack</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span key={s} className="rounded-sm border border-emerald-border/60 bg-emerald-surface px-3 py-1.5 text-xs text-cream-muted">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3 text-sm font-medium text-emerald transition-colors hover:bg-gold-light"
              >
                Live Demo <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}