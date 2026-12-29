import { Github, Linkedin, Mail, MapPin, ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-deep)]/60 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-cinzel-display flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-accent)] bg-[var(--accent-glow)] text-xs font-bold tracking-[0.08em] text-[var(--text-primary)]">
                {personalInfo.monogram}
              </span>
              <span className="font-display-serif text-xl font-bold tracking-wide text-[var(--text-primary)]">
                {personalInfo.displayName}
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm text-[var(--text-secondary)]">
              {personalInfo.title} — {personalInfo.tagline}
            </p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
              <span>{personalInfo.location}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] transition-all hover:-translate-y-0.5 hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] transition-all hover:-translate-y-0.5 hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Send email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] transition-all hover:-translate-y-0.5 hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] transition-all hover:-translate-y-0.5 hover:border-[var(--border-accent)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="celestial-divider my-8" aria-hidden="true" />

        <div className="flex flex-col items-start justify-between gap-2 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {personalInfo.displayName}. All rights reserved.</p>
          <p>Crafted with React, Tailwind CSS, Motion &amp; React Three Fiber.</p>
        </div>
      </div>
    </footer>
  );
}
