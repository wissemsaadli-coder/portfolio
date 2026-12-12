import { site } from "@/data/site";
import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-emerald-border/40 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 sm:flex-row sm:justify-between">
        <p className="font-mono text-xs text-cream-dim">
          © {new Date().getFullYear()} {site.name}. Built with Next.js, deployed on Vercel.
        </p>
        <div className="flex items-center gap-5">
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="text-cream-muted transition-colors hover:text-gold" aria-label="GitHub">
            <Github size={18} />
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-cream-muted transition-colors hover:text-gold" aria-label="LinkedIn">
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${site.email}`} className="text-cream-muted transition-colors hover:text-gold" aria-label="Email">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}