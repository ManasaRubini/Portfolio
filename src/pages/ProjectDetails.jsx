import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  CircleDashed,
  Github,
  ExternalLink,
  Layers,
  Info,
} from 'lucide-react';
import { projects } from '../data/projects';
import ProjectVisualPlaceholder from '../components/ProjectVisualPlaceholder';

const featureBadgeConfig = {
  implemented: {
    label: 'Implemented',
    icon: CheckCircle2,
    className: 'text-[var(--status-done-text)]',
  },
  'in-progress': {
    label: 'In Progress',
    icon: Clock,
    className: 'text-[var(--status-dev-text)]',
  },
  planned: {
    label: 'Planned',
    icon: CircleDashed,
    className: 'text-[var(--text-muted)]',
  },
};

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (project) {
      document.title = `${project.name} | Manasa Rubini G M K`;
    } else {
      document.title = 'Project Not Found | Manasa Rubini G M K';
    }
    return () => {
      document.title = 'Manasa Rubini G M K | AI & Data Science Portfolio';
    };
  }, [project]);

  if (!project) {
    return (
      <main id="main-content" className="flex min-h-[75vh] items-center justify-center px-5 pt-28 pb-20">
        <div className="portfolio-card max-w-md rounded-3xl p-8 text-center">
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Project Not Found</h1>
          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            The requested project case study does not exist or may have been moved.
          </p>
          <Link
            to="/"
            className="btn-primary mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </main>
    );
  }

  const isDeveloped = project.status === 'Developed';
  const relatedProjects = projects.filter((p) => p.id !== project.id);

  return (
    <main id="main-content" className="relative pt-28 pb-24 sm:pt-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        {/* Back button */}
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-8"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
              {project.category}
            </span>
            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium"
              style={{
                backgroundColor: isDeveloped ? 'var(--status-done-bg)' : 'var(--status-dev-bg)',
                color: isDeveloped ? 'var(--status-done-text)' : 'var(--status-dev-text)',
                borderColor: isDeveloped ? 'var(--status-done-border)' : 'var(--status-dev-border)',
              }}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isDeveloped ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
                aria-hidden="true"
              />
              {project.status}
            </span>
            {project.achievement && (
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium"
                style={{
                  backgroundColor: 'var(--gold-bg)',
                  borderColor: 'var(--gold-border)',
                  color: 'var(--gold-text)',
                }}
              >
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                {project.achievement}
              </span>
            )}
          </div>

          <h1 className="font-display-serif mt-4 text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-6xl">
            {project.name}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {project.tagline}
          </p>

          {/* Action links (only shown when real URLs are configured) */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View Source Code</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-accent)]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Open Live Demo</span>
              </a>
            )}
            {!project.githubUrl && !project.liveUrl && (
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-2 text-xs text-[var(--text-muted)]">
                <Info className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Repository and live demo links have not been published yet.</span>
              </span>
            )}
          </div>
        </motion.header>

        {/* Visual / Screenshot Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mt-10"
        >
          <ProjectVisualPlaceholder project={project} />
        </motion.div>

        {/* Optional transparency callout (used for Kaiora) */}
        {project.statusNotice && (
          <div
            role="note"
            className="mt-8 flex items-start gap-3 rounded-2xl border p-5 text-sm leading-relaxed"
            style={{
              backgroundColor: 'var(--status-dev-bg)',
              borderColor: 'var(--status-dev-border)',
              color: 'var(--text-primary)',
            }}
          >
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[var(--status-dev-text)]" aria-hidden="true" />
            <p className="text-[var(--text-secondary)]">{project.statusNotice}</p>
          </div>
        )}

        {/* Overview, Problem & Solution */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <section className="portfolio-card rounded-3xl p-6 sm:p-7">
            <h2 className="font-display-serif text-2xl font-bold text-[var(--text-primary)]">Problem Statement</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {project.problemStatement}
            </p>
          </section>

          <section className="portfolio-card rounded-3xl p-6 sm:p-7">
            <h2 className="font-display-serif text-2xl font-bold text-[var(--text-primary)]">
              {isDeveloped ? 'Implemented Solution' : 'Proposed & Active Solution'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {project.solutionSummary}
            </p>
          </section>
        </div>

        {/* Overview Paragraph */}
        <section className="portfolio-card mt-6 rounded-3xl p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[var(--text-primary)]">Project Overview</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {project.overview}
          </p>

          <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
            Technology Stack
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--border-accent)] bg-[var(--accent-glow)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Main Features */}
        <section className="portfolio-card mt-6 rounded-3xl p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[var(--text-primary)]">Main Features</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {project.features.map((feature) => {
              const cfg = featureBadgeConfig[feature.state] || featureBadgeConfig.implemented;
              const Icon = cfg.icon;
              return (
                <li
                  key={feature.title}
                  className="flex items-start justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4"
                >
                  <div className="flex items-start gap-2.5">
                    <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${cfg.className}`} aria-hidden="true" />
                    <span className="text-sm text-[var(--text-primary)]">{feature.title}</span>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {cfg.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Architecture Overview (conceptual summary, no fabricated diagram) */}
        <section className="portfolio-card mt-6 rounded-3xl p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <Layers className="h-5 w-5 text-[var(--accent-secondary)]" aria-hidden="true" />
            <h2 className="text-xl font-bold text-[var(--text-primary)]">Architecture Overview</h2>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {project.architectureOverview.map((item, idx) => (
              <div
                key={item.layer}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-5"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
                  0{idx + 1} · {item.layer}
                </span>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Other projects */}
        <section className="mt-14 border-t border-[var(--border-subtle)] pt-10">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">Explore Other Projects</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {relatedProjects.map((other) => (
              <Link
                key={other.id}
                to={`/projects/${other.slug}`}
                className="portfolio-card group rounded-2xl p-5 transition-transform hover:-translate-y-0.5"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
                  {other.status}
                </p>
                <h3 className="mt-1.5 text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-soft)]">
                  {other.name}
                </h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)] line-clamp-2">
                  {other.tagline}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
